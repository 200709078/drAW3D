import type { InkTool } from '../document/ink'

/** drAW'ın kalem renkleri; fosforlu kalemde açık, parlak renkler. */
const PEN_COLORS = [
  { name: 'Siyah', value: '#000000' },
  { name: 'Kırmızı', value: '#ff0000' },
  { name: 'Mavi', value: '#0000ff' },
  { name: 'Yeşil', value: '#00a000' },
  { name: 'Turuncu', value: '#ff8000' },
  { name: 'Mor', value: '#800080' },
] as const
const HIGHLIGHTER_COLORS = [
  { name: 'Sarı', value: '#ffe100' },
  { name: 'Yeşil', value: '#2fe05f' },
  { name: 'Pembe', value: '#ff4fb4' },
  { name: 'Mavi', value: '#3aa0ff' },
] as const
const WIDTHS: Record<InkTool, readonly { name: string; value: number }[]> = {
  pen: [{ name: 'İnce', value: 2 }, { name: 'Orta', value: 4 }, { name: 'Kalın', value: 8 }],
  highlighter: [{ name: 'İnce', value: 12 }, { name: 'Orta', value: 20 }, { name: 'Kalın', value: 32 }],
}
const COLORS: Record<InkTool, readonly { name: string; value: string }[]> = { pen: PEN_COLORS, highlighter: HIGHLIGHTER_COLORS }

/** Son seçilen renk ve kalınlık: cihazın tercihi, belgeye girmez. */
const STORAGE_KEY = 'drAW3D.ink'

export interface InkStyle {
  color: string
  width: number
}

export interface InkPalette {
  /** Bir kalem aracı seçiliyken görünür; silgide yalnız "Kalemi Temizle". */
  show(tool: InkTool | 'eraser' | null): void
  style(tool: InkTool): InkStyle
  setClearEnabled(enabled: boolean): void
}

function storedStyles(): Record<InkTool, InkStyle> {
  const fallback: Record<InkTool, InkStyle> = {
    pen: { color: PEN_COLORS[0].value, width: WIDTHS.pen[1]!.value },
    highlighter: { color: HIGHLIGHTER_COLORS[0].value, width: WIDTHS.highlighter[1]!.value },
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Partial<Record<InkTool, Partial<InkStyle>>>
    for (const tool of ['pen', 'highlighter'] as const) {
      const color = saved[tool]?.color
      const width = saved[tool]?.width
      if (COLORS[tool].some(item => item.value === color)) fallback[tool].color = color!
      if (WIDTHS[tool].some(item => item.value === width)) fallback[tool].width = width!
    }
  } catch {
    // Bozuk ya da kapalı depolama: varsayılanlar.
  }
  return fallback
}

export function createInkPalette(root: HTMLElement, options: { onClear(): void }): InkPalette {
  const styles = storedStyles()
  let current: InkTool | 'eraser' | null = null
  const colorsRow = document.createElement('div')
  colorsRow.className = 'ink-palette__group'
  colorsRow.setAttribute('role', 'radiogroup')
  colorsRow.setAttribute('aria-label', 'Renk')
  const widthsRow = document.createElement('div')
  widthsRow.className = 'ink-palette__group'
  widthsRow.setAttribute('role', 'radiogroup')
  widthsRow.setAttribute('aria-label', 'Kalınlık')
  const clearButton = document.createElement('button')
  clearButton.type = 'button'
  clearButton.id = 'inkClear'
  clearButton.className = 'ink-palette__clear'
  clearButton.title = 'Kalemi Temizle: bütün kalem çizgilerini siler, şekiller kalır'
  clearButton.innerHTML = '<img src="./img/inkclear.svg" width="22" height="22" alt=""><span>Kalemi Temizle</span>'
  clearButton.addEventListener('click', () => options.onClear())
  root.append(colorsRow, widthsRow, clearButton)

  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(styles))
    } catch {
      // Seçim sayfa kapanana kadar geçerli.
    }
  }

  function render(): void {
    root.hidden = current === null
    root.dataset.tool = current ?? ''
    colorsRow.replaceChildren()
    widthsRow.replaceChildren()
    const tool = current === 'pen' || current === 'highlighter' ? current : null
    colorsRow.hidden = widthsRow.hidden = tool === null
    if (!tool) return
    const style = styles[tool]
    for (const color of COLORS[tool]) {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'ink-palette__color'
      button.title = color.name
      button.setAttribute('role', 'radio')
      button.setAttribute('aria-label', color.name)
      button.setAttribute('aria-checked', String(color.value === style.color))
      button.dataset.color = color.value
      button.style.setProperty('--swatch', color.value)
      button.addEventListener('click', () => {
        style.color = color.value
        save()
        render()
      })
      colorsRow.append(button)
    }
    for (const width of WIDTHS[tool]) {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'ink-palette__width'
      button.title = `${width.name} (${width.value} piksel)`
      button.setAttribute('role', 'radio')
      button.setAttribute('aria-label', width.name)
      button.setAttribute('aria-checked', String(width.value === style.width))
      button.dataset.width = String(width.value)
      const dot = document.createElement('span')
      const size = Math.min(22, Math.max(3, tool === 'pen' ? width.value * 1.6 : width.value * 0.7))
      dot.style.width = dot.style.height = `${size}px`
      dot.style.background = style.color
      if (tool === 'highlighter') dot.style.opacity = '0.6'
      button.append(dot)
      button.addEventListener('click', () => {
        style.width = width.value
        save()
        render()
      })
      widthsRow.append(button)
    }
  }

  render()
  return {
    show(tool) {
      if (tool === current) return
      current = tool
      render()
    },
    style: tool => ({ ...styles[tool] }),
    setClearEnabled(enabled) {
      clearButton.disabled = !enabled
    },
  }
}
