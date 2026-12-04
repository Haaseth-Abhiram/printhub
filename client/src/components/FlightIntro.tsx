import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'
import { imageUrl, images, interiorLocal } from '@/content/images'
import { SmartImg, palette } from '@/components/fx'

/**
 * Drone-style intro: aerial view of Abu Dhabi -> street -> shopfront -> through the door -> inside.
 * Progress p (0..1) drives every layer; it autoplays once per page load after the loader.
 */
const DURATION = 9000
let played = false

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const sm = (a: number, b: number, p: number) => {
  const t = clamp((p - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export function useFlight() {
  const reduce =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [p, setP] = useState(played || reduce ? 1 : 0)
  const [playing, setPlaying] = useState(false)
  const raf = useRef(0)
  const t0 = useRef(0)
  const from = useRef(0)

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current)
    setPlaying(false)
  }, [])

  const run = useCallback((start = 0) => {
    cancelAnimationFrame(raf.current)
    from.current = start
    t0.current = performance.now()
    setPlaying(true)
    const tick = (now: number) => {
      const v = Math.min(1, from.current + (now - t0.current) / DURATION)
      setP(v)
      if (v < 1) raf.current = requestAnimationFrame(tick)
      else {
        played = true
        setPlaying(false)
      }
    }
    raf.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    if (played || reduce) return
    let started = false
    const go = () => {
      if (started) return
      started = true
      run(0)
    }
    if ((window as unknown as { __phReady?: boolean }).__phReady) go()
    window.addEventListener('ph:ready', go, { once: true })
    const fallback = window.setTimeout(go, 6500)
    return () => {
      window.removeEventListener('ph:ready', go)
      window.clearTimeout(fallback)
      cancelAnimationFrame(raf.current)
    }
  }, [run, reduce])

  const skip = useCallback(() => {
    stop()
    played = true
    setP(1)
  }, [stop])
  const replay = useCallback(() => {
    played = false
    setP(0)
    run(0)
  }, [run])
  const toggle = useCallback(() => {
    if (playing) stop()
    else if (p < 1) {
      // resume from current point
      cancelAnimationFrame(raf.current)
      from.current = p
      t0.current = performance.now()
      setPlaying(true)
      const tick = (now: number) => {
        const v = Math.min(1, from.current + (now - t0.current) / DURATION)
        setP(v)
        if (v < 1) raf.current = requestAnimationFrame(tick)
        else {
          played = true
          setPlaying(false)
        }
      }
      raf.current = requestAnimationFrame(tick)
    }
  }, [playing, p, stop])

  return { p, playing, skip, replay, toggle }
}

/* ---------- Scenes ---------- */

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const blocks = (() => {
  const r = rng(42)
  const out: Array<{ x: number; y: number; w: number; h: number; c: string }> = []
  for (let gy = -2; gy < 12; gy++) {
    for (let gx = -2; gx < 17; gx++) {
      const x = gx * 120 + 8
      const y = gy * 100 + 8
      const cx = x + 52
      const cy = y + 42
      if (Math.abs(cx - 800) < 60 && Math.abs(cy - 500) < 50) continue
      const v = r()
      out.push({
        x,
        y,
        w: 104 - Math.floor(r() * 20),
        h: 84 - Math.floor(r() * 16),
        c: v > 0.9 ? '#2a2233' : v > 0.7 ? '#202020' : '#171717',
      })
    }
  }
  return out
})()

const sideWindows = (() => {
  const r = rng(7)
  return Array.from({ length: 60 }, (_, i) => ({
    x: i % 2 ? 1250 + (i % 6) * 55 : 40 + (i % 6) * 55,
    y: 330 + Math.floor(i / 6) * 48,
    on: r() > 0.55,
  }))
})()

function AerialMap() {
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
      aria-hidden
    >
      <defs>
        <radialGradient id="sea" cx="80%" cy="90%" r="60%">
          <stop offset="0" stopColor="#0f2a3d" />
          <stop offset="1" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pinGlow">
          <stop offset="0" stopColor="#f05a2b" stopOpacity=".8" />
          <stop offset="1" stopColor="#f05a2b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="#0b0b0b" />
      {blocks.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="6" fill={b.c} />
      ))}
      <path
        d="M-100 700 C 300 640 600 820 1000 760 S 1500 640 1700 700 L1700 1100 L-100 1100Z"
        fill="url(#sea)"
      />
      <path
        d="M-100 700 C 300 640 600 820 1000 760 S 1500 640 1700 700"
        stroke="#27aae1"
        strokeOpacity=".35"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M120 1000 C 300 800 500 700 640 560 S 760 510 800 500"
        stroke="#f05a2b"
        strokeWidth="5"
        strokeDasharray="14 12"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="800" cy="500" r="160" fill="url(#pinGlow)" />
      <rect x="748" y="458" width="104" height="84" rx="8" fill="#f05a2b" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="800" cy="500" r="40" fill="none" stroke="#f05a2b" strokeWidth="3">
          <animate
            attributeName="r"
            values="40;180"
            dur="2.4s"
            begin={`${i * 0.8}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.9;0"
            dur="2.4s"
            begin={`${i * 0.8}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  )
}

const arch = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`

function Shopfront() {
  const wins = [
    { x: 430, c: palette[0] },
    { x: 560, c: palette[2] },
    { x: 940, c: palette[4] },
    { x: 1070, c: palette[3] },
  ]
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120a24" />
          <stop offset=".55" stopColor="#3b1840" />
          <stop offset="1" stopColor="#f05a2b" />
        </linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#222" />
          <stop offset="1" stopColor="#080808" />
        </linearGradient>
        <radialGradient id="door" cx=".5" cy=".6" r=".7">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset=".6" stopColor="#ffd9a0" />
          <stop offset="1" stopColor="#f7941d" />
        </radialGradient>
        <radialGradient id="spill" cx=".5" cy="0" r="1">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#sky)" />
      <rect x="0" y="260" width="400" height="400" fill="#121212" />
      <rect x="1200" y="260" width="400" height="400" fill="#121212" />
      {sideWindows.map((w, i) => (
        <rect
          key={i}
          x={w.x}
          y={w.y}
          width="28"
          height="30"
          rx="3"
          fill={w.on ? '#f7c35c' : '#1d1d1d'}
          opacity={w.on ? 0.85 : 1}
        />
      ))}
      <rect
        x="380"
        y="240"
        width="840"
        height="420"
        fill="#191919"
        stroke="#2c2c2c"
        strokeWidth="3"
      />
      <rect x="380" y="240" width="840" height="12" fill="#f05a2b" />
      <rect
        x="520"
        y="275"
        width="560"
        height="120"
        rx="16"
        fill="#0a0a0a"
        stroke="#f05a2b"
        strokeWidth="3"
      />
      <image
        href="/images/logo-light.png"
        x="680"
        y="280"
        width="170"
        height="116"
        preserveAspectRatio="xMidYMid meet"
      />
      <text
        x="800"
        y="418"
        textAnchor="middle"
        fill="#ddd"
        fontSize="22"
        letterSpacing="9"
        fontFamily="Inter Variable, sans-serif"
      >
        PRINTING SERVICES
      </text>
      {wins.map((w) => (
        <g key={w.x}>
          <path d={arch(w.x, 450, 100, 200)} fill={w.c} opacity=".9" />
          <path d={arch(w.x, 450, 100, 200)} fill="none" stroke="#0a0a0a" strokeWidth="8" />
        </g>
      ))}
      <path d={arch(700, 400, 200, 260)} fill="url(#door)" stroke="#f05a2b" strokeWidth="10" />
      <rect x="0" y="660" width="1600" height="340" fill="url(#ground)" />
      <path d="M690 660 L910 660 L1180 1000 L420 1000Z" fill="url(#spill)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={i * 330 - 40} y="900" width="160" height="6" fill="#2b2b2b" />
      ))}
    </svg>
  )
}

/* ---------- Public components ---------- */

export function FlightBackdrop({ p }: { p: number }) {
  const t0 = clamp(p / 0.3)
  const tilt = ease(t0) * 48
  const mapScale = 1 + ease(t0) * 4.5
  const mapOpacity = 1 - sm(0.24, 0.34, p)

  const t1 = clamp((p - 0.22) / 0.5)
  const faceScale = 0.62 * Math.pow(13, t1)
  const faceOpacity = sm(0.22, 0.34, p) * (1 - sm(0.62, 0.72, p))

  const glow = sm(0.5, 0.64, p) * (1 - sm(0.66, 0.78, p))
  const interior = sm(0.62, 0.76, p)
  const interiorScale = 1.45 - 0.45 * sm(0.62, 1, p)
  const dim = 0.1 + 0.25 * sm(0.78, 1, p)

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-black">
      <div
        className="absolute inset-0"
        style={{ opacity: interior, transform: `scale(${interiorScale})` }}
      >
        <SmartImg
          local={interiorLocal}
          fallback={imageUrl(images.whyUs.src, 1920, 1100)}
          alt=""
          className="size-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-ink" style={{ opacity: dim + 0.2 }} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
      </div>
      <div
        className="absolute inset-0"
        style={{
          opacity: faceOpacity,
          transform: `scale(${faceScale})`,
          transformOrigin: '50% 51%',
          willChange: 'transform',
        }}
      >
        <Shopfront />
      </div>
      <div className="absolute inset-0 [perspective:900px]" style={{ opacity: mapOpacity }}>
        <div
          className="size-full"
          style={{
            transform: `rotateX(${tilt}deg) scale(${mapScale})`,
            transformOrigin: '50% 50%',
            willChange: 'transform',
          }}
        >
          <AerialMap />
        </div>
      </div>
      <div
        className="absolute inset-0"
        style={{
          opacity: glow,
          background:
            'radial-gradient(circle at 50% 50%, #fffaf0 0%, #ffd9a0 35%, #f7941d 70%, transparent 100%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
    </div>
  )
}

const captions = [
  { a: 0, b: 0.27, k: 'Abu Dhabi, UAE', s: 'Locating Print Hub…' },
  { a: 0.27, b: 0.58, k: 'Al Danah', s: 'Hamdan Al Hdar Street' },
  { a: 0.58, b: 0.8, k: 'Welcome in', s: 'Design · Print · Brand' },
]

export function FlightHud({
  p,
  playing,
  onSkip,
  onReplay,
  onToggle,
}: {
  p: number
  playing: boolean
  onSkip: () => void
  onReplay: () => void
  onToggle: () => void
}) {
  const alt = Math.round(120 * (1 - ease(clamp(p / 0.72))))
  const cap = captions.find((c) => p >= c.a && p < c.b)
  const done = p >= 1
  return (
    <div className="pointer-events-none absolute inset-0 z-10 text-paper">
      {!done && (
        <>
          {[
            'top-3 left-3 border-t-2 border-l-2',
            'top-3 right-3 border-t-2 border-r-2',
            'bottom-3 left-3 border-b-2 border-l-2',
            'bottom-3 right-3 border-b-2 border-r-2',
          ].map((c) => (
            <span key={c} className={`absolute size-5 border-white/60 sm:size-7 ${c}`} />
          ))}
          <div className="absolute top-5 left-6 flex items-center gap-2 text-[0.6rem] font-medium tracking-[0.25em] uppercase sm:top-7 sm:left-9 sm:text-xs">
            <span className="size-2 animate-pulse rounded-full bg-red-500" /> REC · Drone cam
          </div>
          <div className="absolute top-5 right-6 text-right text-[0.6rem] tracking-[0.2em] uppercase tabular-nums sm:top-7 sm:right-9 sm:text-xs">
            ALT {alt} m
          </div>
          {cap && (
            <div
              key={cap.k}
              className="absolute inset-x-0 bottom-24 animate-fade-up text-center sm:bottom-20"
            >
              <p className="font-display text-3xl font-semibold sm:text-5xl">{cap.k}</p>
              <p className="mt-1 text-xs tracking-[0.3em] text-paper/70 uppercase sm:text-sm">
                {cap.s}
              </p>
            </div>
          )}
          <div className="absolute inset-x-6 bottom-4 sm:inset-x-9 sm:bottom-6">
            <div className="h-0.5 w-full bg-white/20">
              <div className="h-full bg-brand" style={{ width: `${p * 100}%` }} />
            </div>
          </div>
        </>
      )}
      <div className="pointer-events-auto absolute right-4 bottom-4 flex gap-2 sm:right-6 sm:bottom-6">
        {done ? (
          <button
            type="button"
            onClick={onReplay}
            className="flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3.5 py-2 text-xs backdrop-blur hover:border-brand hover:text-brand"
          >
            <RotateCcw className="size-3.5" /> Replay flight
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={onToggle}
              aria-label={playing ? 'Pause flight' : 'Resume flight'}
              className="flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur hover:border-brand hover:text-brand"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
            <button
              type="button"
              onClick={onSkip}
              className="flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3.5 py-2 text-xs backdrop-blur hover:border-brand hover:text-brand"
            >
              Skip <SkipForward className="size-3.5" />
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export const flightMath = { sm }
