/**
 * Continuous paper web for the hero press.
 *
 * The white paper in printer-base.webp is traced into four edge curves (scene pixels, measured from a
 * mask of the paper) and turned into a Coons-patch mesh, so it follows the roller line, the curved
 * left/right edges and the bottom edge exactly. A long strip of the five artworks (press-web.webp) is
 * mapped through that mesh and scrolled from the roller downwards. The photo itself is sampled in the
 * shader, so the paper keeps its own lighting, shadows and white margins; nothing is drawn outside the mesh.
 */
export const SCENE_W = 1672
export const SCENE_H = 941
export const ARTWORKS = 5
/** Sheet length taken by one print plus its blank gap (the art takes 0.30, the gap 0.12). */
export const UNIT = 0.42

type P = [number, number]
const TOP: P[] = [
  [718.9, 288.0],
  [888.9, 288.0],
  [1059.0, 288.0],
  [1229.0, 288.0],
  [1399.1, 288.0],
]
const RIGHT: P[] = [
  [1399.1, 288.0],
  [1388.3, 332.8],
  [1377.0, 377.5],
  [1367.9, 422.2],
  [1360.0, 467.5],
  [1351.0, 512.6],
  [1340.0, 558.0],
  [1328.7, 603.3],
  [1316.4, 648.2],
  [1302.7, 692.7],
  [1285.7, 735.8],
  [1262.8, 776.3],
  [1240.4, 817.2],
  [1216.5, 857.0],
  [1193.3, 897.4],
  [1178.0, 940.0],
]
const BOTTOM: P[] = [
  [164.0, 838.0],
  [231.6, 845.6],
  [299.5, 851.7],
  [367.4, 857.9],
  [435.2, 864.3],
  [503.1, 870.7],
  [570.9, 876.9],
  [638.9, 882.5],
  [706.8, 888.1],
  [774.7, 893.8],
  [842.6, 900.0],
  [910.5, 905.3],
  [978.4, 910.8],
  [1046.3, 917.0],
  [1114.3, 922.1],
  [1178.0, 940.0],
]
const LEFT: P[] = [
  [718.9, 288.0],
  [710.7, 335.2],
  [700.0, 389.0],
  [681.7, 439.1],
  [661.2, 491.7],
  [636.6, 542.7],
  [605.2, 589.8],
  [566.6, 631.1],
  [521.3, 665.1],
  [471.8, 692.6],
  [420.7, 717.3],
  [369.3, 741.4],
  [318.0, 765.6],
  [266.5, 789.3],
  [215.1, 813.4],
  [164.0, 838.0],
]
const P00: P = TOP[0]!
const P10: P = TOP[TOP.length - 1]!
const P01: P = BOTTOM[0]!
const P11: P = BOTTOM[BOTTOM.length - 1]!

function curve(pts: P[]) {
  const d = [0]
  for (let i = 1; i < pts.length; i++) {
    d.push(d[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]))
  }
  const total = d[d.length - 1]!
  return (t: number): P => {
    const s = Math.min(1, Math.max(0, t)) * total
    let i = 1
    while (i < d.length - 1 && d[i]! < s) i++
    const k = (s - d[i - 1]!) / (d[i]! - d[i - 1]! || 1)
    const a = pts[i - 1]!
    const b = pts[i]!
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
  }
}
const T = curve(TOP)
const R = curve(RIGHT)
const B = curve(BOTTOM)
const L = curve(LEFT)

function coons(u: number, v: number): P {
  const t = T(u)
  const b = B(u)
  const l = L(v)
  const r = R(v)
  const f = (i: 0 | 1) =>
    (1 - v) * t[i] +
    v * b[i] +
    (1 - u) * l[i] +
    u * r[i] -
    ((1 - u) * (1 - v) * P00[i] + u * (1 - v) * P10[i] + (1 - u) * v * P01[i] + u * v * P11[i])
  return [f(0), f(1)]
}

/** Triangle mesh of the sheet: interleaved clip-space x, y, then sheet u, v. */
export function buildMesh(nu = 96, nv = 64) {
  const verts: number[] = []
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const u = i / nu
      const v = j / nv
      const [x, y] = coons(u, v)
      verts.push((x / SCENE_W) * 2 - 1, 1 - (y / SCENE_H) * 2, u, v)
    }
  }
  const idx: number[] = []
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i
      const b = a + 1
      const c = a + nu + 1
      const d = c + 1
      idx.push(a, b, c, b, d, c)
    }
  }
  return { verts: new Float32Array(verts), idx: new Uint16Array(idx) }
}

export const VERT = `
attribute vec2 aPos;
attribute vec2 aUV;
varying vec2 vUV;
varying vec2 vScr;
void main(){
  vUV = aUV;
  vScr = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`

export const FRAG = `
precision highp float;
uniform sampler2D uTex;
uniform sampler2D uBase;
uniform float uF;
varying vec2 vUV;
varying vec2 vScr;
const float UNIT = ${UNIT.toFixed(3)};
const float N = ${ARTWORKS.toFixed(1)};
void main(){
  float u = vUV.x, v = vUV.y;
  // strip coordinate: print 0 starts at the roller (v = 0) when uF = 0, later prints follow above it
  float y = v - uF;
  float a = mod(y + (N - 1.0) * UNIT, N * UNIT) / (N * UNIT);
  vec3 art = texture2D(uTex, vec2(u, a)).rgb;
  // the photographed paper: its own lighting, shadow and white margin
  vec3 base = texture2D(uBase, vScr).rgb;
  float luma = dot(base, vec3(0.299, 0.587, 0.114));
  float shade = clamp(luma / 0.975, 0.0, 1.0);
  // ink appears as the paper leaves the roller; the outer paper margin always stays white
  float ink = smoothstep(0.012, 0.16, v);
  ink *= smoothstep(0.0, 0.012, u) * smoothstep(1.0, 0.988, u) * smoothstep(1.0, 0.985, v);
  vec3 printed = art * shade;
  gl_FragColor = vec4(mix(base, printed, ink), 1.0);
}`

export type Outline = { TOP: P[]; RIGHT: P[]; BOTTOM: P[]; LEFT: P[] }

/** Coons-patch mesh for any traced sheet outline (scene pixels); vertices are in clip space for a w x h scene. */
export function meshFor(o: Outline, w: number, h: number, nu = 64, nv = 48) {
  const T = curve(o.TOP)
  const R = curve(o.RIGHT)
  const B = curve(o.BOTTOM)
  const L = curve(o.LEFT)
  const a = o.TOP[0]!
  const b = o.TOP[o.TOP.length - 1]!
  const c = o.BOTTOM[0]!
  const d = o.BOTTOM[o.BOTTOM.length - 1]!
  const verts: number[] = []
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const u = i / nu
      const v = j / nv
      const t = T(u)
      const bo = B(u)
      const l = L(v)
      const r = R(v)
      const f = (k: 0 | 1) =>
        (1 - v) * t[k] +
        v * bo[k] +
        (1 - u) * l[k] +
        u * r[k] -
        ((1 - u) * (1 - v) * a[k] + u * (1 - v) * b[k] + (1 - u) * v * c[k] + u * v * d[k])
      verts.push((f(0) / w) * 2 - 1, 1 - (f(1) / h) * 2, u, v)
    }
  }
  const idx: number[] = []
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const p = j * (nu + 1) + i
      idx.push(p, p + 1, p + nu + 1, p + 1, p + nu + 2, p + nu + 1)
    }
  }
  return { verts: new Float32Array(verts), idx: new Uint16Array(idx) }
}
