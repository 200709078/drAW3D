import type { ScreenPoint } from '../app/camera-state'
import type { Vec3 } from '../geometry/vec3'

/**
 * Kalemle açıklama çizgileri (2026-12-13, drAW2D'nin kalemiyle aynı stilde). Geometri nesnesi değildir: kartlarda
 * görünmez, seçilmez, araçlara karışmaz. Noktaları dünya koordinatındadır: çizildiği andaki bakış yönüne dik, kameranın
 * baktığı merkezden geçen düzlemdedir; kamera dönünce çizgi sahneyle birlikte döner (2B'deki "düzleme yapışsın" kararının
 * 3B karşılığı). Kalınlık ekran pikselidir. Bir çizgi oluşunca değişmez (dondurulur): geçmiş adımları çizgileri
 * kopyalamadan paylaşır.
 */
export type InkTool = 'pen' | 'highlighter'

export interface InkStroke {
  readonly tool: InkTool
  /** `#rrggbb`. */
  readonly color: string
  /** CSS pixels, whatever the zoom. */
  readonly width: number
  /** x0, y0, z0, x1, y1, z1, … in world coordinates. */
  readonly points: readonly number[]
}

/** Fosforlu kalem yarı saydamdır; altındaki şekil görünür. */
export const HIGHLIGHTER_ALPHA = 0.35
const MIN_WIDTH = 0.5
const MAX_WIDTH = 100
const COLOR = /^#[0-9a-f]{6}$/i

export function freezeStroke(stroke: InkStroke): InkStroke {
  return Object.freeze({ ...stroke, points: Object.freeze([...stroke.points]) })
}

export function strokePoints(stroke: InkStroke): Vec3[] {
  const points: Vec3[] = []
  for (let i = 0; i + 2 < stroke.points.length; i += 3) points.push({ x: stroke.points[i]!, y: stroke.points[i + 1]!, z: stroke.points[i + 2]! })
  return points
}

/** Dosyada kısa kalsın: yedi anlamlı basamak (piksel altı doğruluk). */
const compact = (value: number) => Number(value.toPrecision(7))

export function serializeInk(strokes: readonly InkStroke[]): unknown[] {
  return strokes.map(stroke => ({
    tool: stroke.tool, color: stroke.color, width: stroke.width, points: stroke.points.map(compact),
  }))
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Bir dosyanın `ink` alanı; yoksa boş, bozuksa null. */
export function parseInk(value: unknown): InkStroke[] | null {
  if (value === undefined) return []
  if (!Array.isArray(value)) return null
  const strokes: InkStroke[] = []
  for (const item of value) {
    if (!isRecord(item) || (item.tool !== 'pen' && item.tool !== 'highlighter')
      || typeof item.color !== 'string' || !COLOR.test(item.color)
      || typeof item.width !== 'number' || !(item.width >= MIN_WIDTH && item.width <= MAX_WIDTH)
      || !Array.isArray(item.points) || item.points.length < 3 || item.points.length % 3 !== 0
      || !item.points.every(point => typeof point === 'number' && Number.isFinite(point))) return null
    strokes.push(freezeStroke({ tool: item.tool, color: item.color, width: item.width, points: item.points as number[] }))
  }
  return strokes
}

function segmentDistance(p: ScreenPoint, a: ScreenPoint, b: ScreenPoint): number {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const length = dx * dx + dy * dy
  const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / length))
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy))
}

/** Silgi: ekranda bu noktanın `tolerance` kadar yakınından geçen çizgiler (kalınlığının yarısı da sayılır). */
export function strokesAt(strokes: readonly InkStroke[], spot: ScreenPoint, tolerance: number,
  toScreen: (point: Vec3) => ScreenPoint | null): Set<InkStroke> {
  const hit = new Set<InkStroke>()
  for (const stroke of strokes) {
    const reach = tolerance + stroke.width / 2
    const screen = strokePoints(stroke).map(toScreen)
    if (screen.length === 1 && screen[0] && Math.hypot(spot.x - screen[0].x, spot.y - screen[0].y) <= reach) hit.add(stroke)
    for (let i = 1; i < screen.length && !hit.has(stroke); i++) {
      const a = screen[i - 1]
      const b = screen[i]
      if (a && b && segmentDistance(spot, a, b) <= reach) hit.add(stroke)
    }
  }
  return hit
}
