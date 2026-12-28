/**
 * Halftone Bloom: dots bloom in a disc at the centre, flow into the Print Hub logo (positions sampled from
 * the real logo image) and resolve into the original full-colour logo. Drawn on a canvas by the global loader.
 */
const LOGO_SRC = '/images/logo-original.webp'
export const PALETTE = ['#F15A24', '#F79422', '#EC008C', '#91CA43', '#25A8D6']

/** Stage lengths in ms at normal speed (about 2.1 s in all). */
const BLOOM_MS = 600
const FORM_MS = 1000
const REVEAL_MS = 500
export const TOTAL_MS = BLOOM_MS + FORM_MS + REVEAL_MS

type Dot = {
  sx: number // bloom position
  sy: number
  tx: number // logo position
  ty: number
  r0: number // bloom radius
  r1: number // logo radius
  delay: number // 0..1 stagger inside the formation stage
  swirl: number
  color: string
}

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Small deterministic random so the pattern is the same on every visit. */
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

/** The opaque part of the logo image, cropped to its bounding box. */
function cropLogo(img: HTMLImageElement) {
  const c = document.createElement('canvas')
  c.width = img.naturalWidth
  c.height = img.naturalHeight
  const x = c.getContext('2d', { willReadFrequently: true })!
  x.drawImage(img, 0, 0)
  const { data } = x.getImageData(0, 0, c.width, c.height)
  let x0 = c.width
  let y0 = c.height
  let x1 = 0
  let y1 = 0
  for (let y = 0; y < c.height; y++) {
    for (let px = 0; px < c.width; px++) {
      if (data[(y * c.width + px) * 4 + 3]! > 20) {
        if (px < x0) x0 = px
        if (px > x1) x1 = px
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
    }
  }
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }
}

/** Builds the halftone dots for a logo of w x h css pixels. */
function buildDots(img: HTMLImageElement, crop: ReturnType<typeof cropLogo>, w: number, h: number) {
  const g = Math.max(2.6, w / 78) // halftone grid spacing
  const S = 2 // sample at 2x for smoother coverage
  const off = document.createElement('canvas')
  off.width = Math.round(w * S)
  off.height = Math.round(h * S)
  const ox = off.getContext('2d', { willReadFrequently: true })!
  ox.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, off.width, off.height)
  const px = ox.getImageData(0, 0, off.width, off.height).data
  const rand = rng(7)

  const cell = g * S
  const cols = Math.floor(w / g)
  const rows = Math.floor(h / g)
  const gx0 = (w - cols * g) / 2
  const gy0 = (h - rows * g) / 2
  const logo: { x: number; y: number; r: number; color: string }[] = []
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      let sum = 0
      let n = 0
      const sx = Math.floor((gx0 + i * g) * S)
      const sy = Math.floor((gy0 + j * g) * S)
      for (let yy = sy; yy < sy + cell; yy++) {
        for (let xx = sx; xx < sx + cell; xx++) {
          if (xx >= off.width || yy >= off.height) continue
          sum += px[(yy * off.width + xx) * 4 + 3]!
          n++
        }
      }
      const cover = n ? sum / n / 255 : 0
      if (cover < 0.3) continue
      // colour patchwork in small blocks, like a colour-separated halftone proof
      const bx = Math.floor(i / 3)
      const by = Math.floor(j / 3)
      const color = PALETTE[(bx * 7 + by * 13 + ((bx * by) % 3)) % PALETTE.length]!
      logo.push({
        x: gx0 + (i + 0.5) * g,
        y: gy0 + (j + 0.5) * g,
        r: g * 0.5 * (0.62 + 0.5 * cover),
        color,
      })
    }
  }

  // the bloom: a disc of dots on a square grid at the centre
  const R = Math.min(w * 0.27, 64)
  const sp = g * 1.9
  const cx = w / 2
  const cy = h / 2
  const src: { x: number; y: number; r: number; a: number; d: number }[] = []
  for (let y = -R; y <= R; y += sp) {
    for (let x = -R; x <= R; x += sp) {
      const d = Math.hypot(x, y)
      if (d > R) continue
      src.push({
        x: cx + x,
        y: cy + y,
        r: g * 0.5 * (0.35 + rand() * 0.8),
        a: Math.atan2(y, x),
        d: d / R,
      })
    }
  }
  src.sort((a, b) => a.a - b.a || a.d - b.d)
  logo.sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx))

  const dots: Dot[] = logo.map((l, k) => {
    const s = src[Math.min(src.length - 1, Math.floor((k * src.length) / logo.length))]!
    return {
      sx: s.x,
      sy: s.y,
      tx: l.x,
      ty: l.y,
      r0: s.r,
      r1: l.r,
      delay: rand() * 0.32,
      swirl: (rand() - 0.5) * 0.45,
      color: l.color,
    }
  })
  return dots
}

export type Halftone = {
  img: HTMLImageElement
  crop: ReturnType<typeof cropLogo>
  dots: Dot[]
  w: number
  h: number
}

let imgPromise: Promise<HTMLImageElement> | null = null
const cache = new Map<number, Halftone>()

function loadImage() {
  imgPromise ??= new Promise<HTMLImageElement>((res, rej) => {
    const img = new Image()
    img.onload = () => res(img)
    img.onerror = () => {
      imgPromise = null // allow a retry on the next navigation
      rej(new Error('logo failed to load'))
    }
    img.src = LOGO_SRC
  })
  return imgPromise
}

/** Loads the logo and builds (once per logo width) the dots that form it. */
export async function loadHalftone(w: number): Promise<Halftone> {
  const hit = cache.get(w)
  if (hit) return hit
  const img = await loadImage()
  const crop = cropLogo(img)
  const h = Math.round((w * crop.h) / crop.w)
  const out = { img, crop, dots: buildDots(img, crop, w, h), w, h }
  cache.set(w, out)
  return out
}

export const LOGO_PAD = 40

/** Draws one frame. `t` is ms since the animation started; `speed` scales the whole timeline (1 = 2.1 s). */
export function drawFrame(ctx: CanvasRenderingContext2D, ht: Halftone, t: number, speed: number) {
  const { dots, img, crop, w, h } = ht
  const pad = LOGO_PAD
  const bloomEnd = BLOOM_MS * speed
  const formEnd = (BLOOM_MS + FORM_MS) * speed
  const revealEnd = TOTAL_MS * speed
  ctx.clearRect(-pad, -pad, w + pad * 2, h + pad * 2)
  const reveal = clamp((t - formEnd) / (revealEnd - formEnd))
  const dotAlpha = 1 - easeInOut(clamp((reveal - 0.25) / 0.75))
  const grow = 1 + 0.45 * easeOut(reveal)
  const bloomT = easeOut(clamp(t / bloomEnd))
  const formT = (t - bloomEnd) / (formEnd - bloomEnd)
  const cx = w / 2
  const cy = h / 2

  if (dotAlpha > 0) {
    // group by colour so each frame needs only a handful of fills
    for (const color of PALETTE) {
      ctx.beginPath()
      for (const d of dots) {
        if (d.color !== color) continue
        let x: number
        let y: number
        let r: number
        if (t < bloomEnd) {
          const dist = Math.hypot(d.sx - cx, d.sy - cy)
          const p = easeOut(clamp((t / bloomEnd - (dist / (w * 0.3)) * 0.35) / 0.65))
          x = cx + (d.sx - cx) * bloomT
          y = cy + (d.sy - cy) * bloomT
          r = d.r0 * p
        } else {
          const e = easeInOut(clamp((formT - d.delay) / (1 - 0.32)))
          const dx = d.tx - d.sx
          const dy = d.ty - d.sy
          const bend = Math.sin(Math.PI * e) * d.swirl
          x = d.sx + dx * e - dy * bend
          y = d.sy + dy * e + dx * bend
          r = d.r0 + (d.r1 - d.r0) * e
        }
        if (r <= 0.05) continue
        const rr = r * grow
        ctx.moveTo(x + rr, y)
        ctx.arc(x, y, rr, 0, Math.PI * 2)
      }
      ctx.globalAlpha = dotAlpha
      ctx.fillStyle = color
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }
  if (reveal > 0) {
    ctx.globalAlpha = easeInOut(reveal)
    ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, w, h)
    ctx.globalAlpha = 1
  }
}
