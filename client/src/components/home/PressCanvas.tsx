import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import { ARTWORKS, FRAG, SCENE_H, SCENE_W, UNIT, VERT, buildMesh } from './press-web'

export type PressHandle = { pick: (k: number) => void }

const PERIOD = ARTWORKS * UNIT
const BASE = UNIT / 4.6 // one print per ~4.6 s, constant paper speed
const FAST = 0.5 // sheet lengths/s while winding to a picked artwork

/**
 * WebGL layer drawn exactly over the press photo. Everything else in the scene stays still;
 * only the paper web moves. Calls onIndex when a different print becomes the main one on the sheet and
 * writes the pass progress to the `--prog` custom property of `progressEl`.
 */
export function PressCanvas({
  active,
  onIndex,
  onReady,
  progressEl,
  handleRef,
}: {
  active: boolean
  onIndex: (k: number) => void
  onReady: (ok: boolean) => void
  progressEl: () => HTMLElement | null
  handleRef: Ref<PressHandle>
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const state = useRef({ F: 0, target: null as number | null, active, last: -1 })
  const cb = useRef({ onIndex, onReady, progressEl })
  useEffect(() => {
    cb.current = { onIndex, onReady, progressEl }
  })
  useEffect(() => {
    state.current.active = active
  }, [active])

  useImperativeHandle(handleRef, () => ({
    pick: (k) => {
      const s = state.current
      // next time print k sits exactly on the sheet, at least a little way ahead of now
      let t = k * UNIT
      while (t < s.F + 0.12) t += PERIOD
      s.target = t
    },
  }))

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const gl = el.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true })
    if (!gl) {
      cb.current.onReady(false)
      return
    }
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      cb.current.onReady(false)
      return
    }
    gl.useProgram(prog)
    const mesh = buildMesh()
    const vb = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, vb)
    gl.bufferData(gl.ARRAY_BUFFER, mesh.verts, gl.STATIC_DRAW)
    const ib = gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx, gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'aPos')
    const aUV = gl.getAttribLocation(prog, 'aUV')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0)
    gl.enableVertexAttribArray(aUV)
    gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 16, 8)
    const uF = gl.getUniformLocation(prog, 'uF')
    gl.uniform1i(gl.getUniformLocation(prog, 'uTex'), 0)
    gl.uniform1i(gl.getUniformLocation(prog, 'uBase'), 1)
    const mk = (unit: number) => {
      const t = gl.createTexture()
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t)
      return t
    }
    const tex = mk(0)
    const baseTex = mk(1)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGB,
      1,
      1,
      0,
      gl.RGB,
      gl.UNSIGNED_BYTE,
      new Uint8Array([246, 247, 250]),
    )
    gl.clearColor(0, 0, 0, 0)

    let raf = 0
    let dead = false
    let prev = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      const w = Math.round(el.clientWidth * dpr)
      const h = Math.round((w * SCENE_H) / SCENE_W)
      if (el.width !== w || el.height !== h) {
        el.width = w
        el.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      const s = state.current
      const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0
      prev = now
      if (!s.active || document.hidden) {
        prev = 0
        return
      }
      resize()
      let speed = BASE
      if (s.target !== null) {
        const remain = s.target - s.F
        speed = Math.min(FAST, Math.max(BASE, remain * 2.2))
        if (remain <= speed * dt) {
          s.F = s.target
          s.target = null
          speed = 0
        }
      }
      s.F += speed * dt
      const phase = (s.F % PERIOD) / UNIT
      const j = Math.floor(phase + 0.5)
      const k = ((j % ARTWORKS) + ARTWORKS) % ARTWORKS
      if (k !== s.last) {
        s.last = k
        cb.current.onIndex(k)
      }
      cb.current.progressEl()?.style.setProperty('--prog', String(phase + 0.5 - j))
      gl.uniform1f(uF, s.F % PERIOD)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawElements(gl.TRIANGLES, mesh.idx.length, gl.UNSIGNED_SHORT, 0)
    }

    const load = (src: string) =>
      new Promise<HTMLImageElement>((res, rej) => {
        const im = new Image()
        im.onload = () => res(im)
        im.onerror = rej
        im.src = src
      })
    const upload = (unit: number, t: WebGLTexture | null, im: HTMLImageElement) => {
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im)
    }
    Promise.all([load('/images/home/press-web.webp'), load('/images/home/printer-base.webp')]).then(
      ([atlas, base]) => {
        if (dead) return
        upload(0, tex, atlas)
        upload(1, baseTex, base)
        resize()
        raf = requestAnimationFrame(draw)
        cb.current.onReady(true)
      },
      () => cb.current.onReady(false),
    )
    return () => {
      dead = true
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full"
      style={{ transition: 'opacity .3s' }}
    />
  )
}
