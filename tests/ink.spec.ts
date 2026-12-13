import { expect, test, type Page } from '@playwright/test'
import { parseDocument, serializeDocument } from '../src/document/file-format'
import { GeometryDocument } from '../src/document/geometry-document'
import { freezeStroke, parseInk, strokesAt } from '../src/document/ink'

// Kalemle açıklama çizimi (2026-12-13, drAW2D'deki gibi): çizgiler dünya koordinatında (çizildiği andaki bakışa dik,
// kameranın merkezinden geçen düzlemde), şekillerle tek geri alma geçmişi, .drw3'te isteğe bağlı `ink`.

interface Saved { ink?: { tool: string; color: string; width: number; points: number[] }[]; objects?: unknown[]; camera?: { position: { x: number } } }

async function open(page: Page): Promise<string[]> {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/')
  await page.waitForFunction(() => (window.drAW3DApp?.frames() ?? 0) > 0)
  return errors
}

const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('drAW3D.autosave') ?? '{}') as Saved)
const inkCount = async (page: Page) => (await saved(page)).ink?.length ?? 0

async function chooseTool(page: Page, action: string): Promise<void> {
  await page.evaluate(name => window.drAW3DToolbar!.selectToolByAction(name, { showToast: false }), action)
}

async function drawStroke(page: Page, from: { x: number; y: number }, to: { x: number; y: number }): Promise<void> {
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  for (let step = 1; step <= 10; step++) await page.mouse.move(from.x + (to.x - from.x) * step / 10, from.y + (to.y - from.y) * step / 10)
  await page.mouse.up()
}

async function command(page: Page, text: string): Promise<void> {
  await page.locator('#giris').fill(text)
  await page.locator('#giris').press('Enter')
}

test('kalem çizer, kamerayı döndürmez; geri al şekil ve kalem için tek zaman çizelgesi; Kalemi Temizle yalnız kalemi siler', async ({ page }) => {
  test.slow()
  const errors = await open(page)
  await command(page, 'A=(1,2,3)')
  await expect.poll(async () => (await saved(page)).objects?.length ?? 0).toBe(1)
  const cameraBefore = (await saved(page)).camera!.position.x
  await chooseTool(page, 'pen')
  await expect(page.locator('#inkPalette')).toBeVisible()
  await page.locator('#inkPalette .ink-palette__color[title="Mavi"]').click()
  await drawStroke(page, { x: 400, y: 300 }, { x: 600, y: 380 })
  await expect.poll(() => inkCount(page)).toBe(1)
  const stroke = (await saved(page)).ink![0]!
  expect(stroke).toMatchObject({ tool: 'pen', color: '#0000ff', width: 4 })
  expect(stroke.points.length % 3).toBe(0)
  expect(stroke.points.length).toBeGreaterThan(6)
  expect((await saved(page)).camera!.position.x).toBeCloseTo(cameraBefore, 6)
  await expect(page.locator('#mainToolbar')).toHaveAttribute('data-action', 'pen')

  await page.locator('#undo').click()
  await expect.poll(() => inkCount(page)).toBe(0)
  expect((await saved(page)).objects?.length).toBe(1)
  await expect(page.locator('#mainToolbar')).toHaveAttribute('data-action', 'pen')
  await page.locator('#redo').click()
  await expect.poll(() => inkCount(page)).toBe(1)
  await page.locator('#inkClear').click()
  await expect.poll(() => inkCount(page)).toBe(0)
  expect((await saved(page)).objects?.length).toBe(1)
  await page.locator('#undo').click()
  await expect.poll(() => inkCount(page)).toBe(1)

  await page.keyboard.press('Escape')
  await expect(page.locator('#mainToolbar')).toHaveAttribute('data-action', 'select')
  await expect(page.locator('#inkPalette')).toBeHidden()
  expect(errors).toEqual([])
})

test('silgi üstünden geçtiği çizgiyi siler, tek adımda geri alınır; fosforlu kalem otomatik kayıttan geri gelir', async ({ page }) => {
  test.slow() // SwiftShader yük altında her kalem hareketini yavaş çiziyor; iki açılış ve 22 hareket 30 sn'yi aşabiliyor
  await open(page)
  await chooseTool(page, 'highlighter')
  await drawStroke(page, { x: 400, y: 300 }, { x: 600, y: 300 })
  await drawStroke(page, { x: 400, y: 450 }, { x: 600, y: 450 })
  await expect.poll(() => inkCount(page)).toBe(2)
  await chooseTool(page, 'inkeraser')
  await expect(page.locator('#inkPalette .ink-palette__color')).toHaveCount(0)
  await drawStroke(page, { x: 500, y: 280 }, { x: 500, y: 320 })
  await expect.poll(() => inkCount(page)).toBe(1)
  await page.locator('#undo').click()
  await expect.poll(() => inkCount(page)).toBe(2)
  await page.reload()
  await page.waitForFunction(() => (window.drAW3DApp?.frames() ?? 0) > 0)
  await expect.poll(() => inkCount(page)).toBe(2)
  expect((await saved(page)).ink![0]!.tool).toBe('highlighter')
  await expect(page.locator('#undo')).toBeDisabled()
})

test('dokunmatik: tek parmak çizer, ikinci parmak çizgiyi bırakır', async ({ page }) => {
  await open(page)
  const client = await page.context().newCDPSession(page)
  await chooseTool(page, 'pen')
  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: { x: number; y: number }[]) =>
    client.send('Input.dispatchTouchEvent', { type, touchPoints: points.map((point, id) => ({ ...point, id, radiusX: 1, radiusY: 1, force: 1 })) })
  await touch('touchStart', [{ x: 400, y: 300 }])
  for (let step = 1; step <= 6; step++) await touch('touchMove', [{ x: 400 + step * 20, y: 300 }])
  await touch('touchEnd', [])
  await expect.poll(() => inkCount(page)).toBe(1)
  await touch('touchStart', [{ x: 400, y: 450 }])
  await touch('touchMove', [{ x: 420, y: 450 }])
  await touch('touchStart', [{ x: 420, y: 450 }, { x: 520, y: 450 }])
  for (let step = 1; step <= 6; step++) await touch('touchMove', [{ x: 420 - step * 15, y: 450 }, { x: 520 + step * 15, y: 450 }])
  await touch('touchEnd', [])
  await page.waitForTimeout(1300)
  expect(await inkCount(page)).toBe(1)
})

test('dosya biçimi ve geçmiş: ink isteğe bağlı alan, bozuğu reddedilir; çizgi adımı nesneleri kopyalamaz', () => {
  const stroke = freezeStroke({ tool: 'pen', color: '#ff0000', width: 4, points: [0.123456789, 1, 2] })
  const parsed = parseDocument(serializeDocument({ objects: [], ink: [stroke] }))
  expect(parsed).toMatchObject({ ok: true, ink: [{ tool: 'pen', color: '#ff0000', width: 4, points: [0.1234568, 1, 2] }] })
  expect(JSON.parse(serializeDocument({ objects: [] }))).not.toHaveProperty('ink')
  expect(parseDocument('{"app":"drAW3D","format":1,"objects":[]}')).toMatchObject({ ok: true, ink: [] })
  expect(parseInk([{ tool: 'pen', color: '#000000', width: 4, points: [0, 0] }])).toBeNull()

  const geometry = new GeometryDocument()
  geometry.ink = [stroke]
  expect(geometry.commit()).toBe(true)
  expect(geometry.commit()).toBe(false)
  geometry.undo()
  expect(geometry.ink).toEqual([])
  geometry.redo()
  expect(geometry.ink[0]).toBe(stroke)

  // Silgi ekranda bakar: dünya noktası ekrana nasıl düşüyorsa.
  const flat = (point: { x: number; y: number }) => ({ x: point.x * 100, y: point.y * 100 })
  const line = freezeStroke({ tool: 'pen', color: '#000000', width: 4, points: [0, 0, 0, 2, 0, 0] })
  expect(strokesAt([line], { x: 100, y: 5 }, 10, flat).size).toBe(1)
  expect(strokesAt([line], { x: 100, y: 40 }, 10, flat).size).toBe(0)
})
