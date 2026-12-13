import * as THREE from 'three'
import { LineMaterial } from 'three/addons/lines/LineMaterial.js'
import { HIGHLIGHTER_ALPHA, strokePoints, type InkStroke } from '../document/ink'
import { EdgeLines } from './edge-lines'

/** Kalem çizgileri şekillerin önünde durur: derinliğe bakmadan, en son çizilir (saydam asetat gibi). */
const INK_RENDER_ORDER = 1000

/**
 * Kalem çizgileri sahnede: çizgi başına bir `EdgeLines` (kalınlık piksel). Fosforlu kalemin parçaları üst üste binen
 * köşelerde koyulaşmasın diye her fosforlu çizgi şablon (stencil) tamponuna kendi numarasını yazar: bir piksel aynı
 * çizgide bir kez boyanır, başka çizgilerle yine üst üste biner.
 */
export class InkLayer {
  private readonly group = new THREE.Group()
  private readonly views = new Map<InkStroke, EdgeLines>()
  private readonly current = new EdgeLines()
  private currentKey = ''

  constructor(scene: THREE.Scene) {
    this.group.renderOrder = INK_RENDER_ORDER
    scene.add(this.group)
    this.current.visible = false
    this.current.renderOrder = INK_RENDER_ORDER + 1
    this.group.add(this.current)
  }

  private static material(stroke: Pick<InkStroke, 'tool' | 'color' | 'width'>, stencilRef: number): LineMaterial {
    const highlighter = stroke.tool === 'highlighter'
    const material = new LineMaterial({
      color: new THREE.Color(stroke.color).getHex(), linewidth: stroke.width,
      transparent: highlighter, opacity: highlighter ? HIGHLIGHTER_ALPHA : 1, depthTest: false, depthWrite: false,
    })
    if (highlighter) {
      material.stencilWrite = true
      material.stencilRef = stencilRef
      material.stencilFunc = THREE.NotEqualStencilFunc
      material.stencilZPass = THREE.ReplaceStencilOp
    }
    return material
  }

  /** Belgenin çizgileri; değişmeyen çizgilerin görünümü yeniden kurulmaz. */
  sync(strokes: readonly InkStroke[]): void {
    const keep = new Set(strokes)
    for (const [stroke, view] of this.views) {
      if (keep.has(stroke)) continue
      this.group.remove(view)
      view.dispose()
      ;(view.material as LineMaterial).dispose()
      this.views.delete(stroke)
    }
    strokes.forEach((stroke, index) => {
      let view = this.views.get(stroke)
      if (!view) {
        view = new EdgeLines()
        view.material = InkLayer.material(stroke, 1 + index % 254)
        view.setPolyline(InkLayer.drawable(strokePoints(stroke)))
        this.views.set(stroke, view)
        this.group.add(view)
      }
      // Çizim sırası belge sırası: sonra çizilen üstte.
      view.renderOrder = INK_RENDER_ORDER + index
      const material = view.material as LineMaterial
      if (material.stencilWrite) material.stencilRef = 1 + index % 254
    })
    this.current.renderOrder = INK_RENDER_ORDER + strokes.length + 1
  }

  /** Çizilmekte olan çizgi; null gizler. */
  setCurrent(stroke: InkStroke | null): void {
    if (!stroke) {
      this.current.visible = false
      return
    }
    const key = `${stroke.tool}:${stroke.color}:${stroke.width}`
    if (key !== this.currentKey) {
      ;(this.current.material as LineMaterial).dispose()
      this.current.material = InkLayer.material(stroke, 255)
      this.currentKey = key
    }
    this.current.setPolyline(InkLayer.drawable(strokePoints(stroke)))
    this.current.visible = true
  }

  /** Tek noktalık dokunuş da görünsün: sıfır uzunluklu bir parça yuvarlak uçla benek olur. */
  private static drawable(points: ReturnType<typeof strokePoints>) {
    return points.length === 1 ? [points[0]!, points[0]!] : points
  }
}
