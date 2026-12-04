import type { ComponentType } from 'react'
import { palette } from '@/components/fx'

export interface LoaderVariant {
  id: number
  name: string
  desc: string
  light?: boolean
  /** Variant draws its own progress UI (the shell hides its bottom bar). */
  ownProgress?: boolean
  Component: ComponentType<{ progress: number }>
}

const darkLogo = '/images/logo-light.png'
const lightLogo = '/images/logo.png'
const enter = 'animate-[loader-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both]'

/** 1. Curtain: logo on navy grid, tagline, gold rule. */
function Curtain() {
  return (
    <div className="flex flex-col items-center">
      <img src={darkLogo} alt="" className={`h-28 w-auto sm:h-40 ${enter}`} />
      <div className="mt-6 h-px w-16 bg-brand" />
      <p className="mt-4 text-[0.7rem] font-medium tracking-[0.35em] text-paper/60 uppercase">
        Design · Print · Brand
      </p>
    </div>
  )
}

/** 2. Colour dots: five logo colours bounce in sequence. */
function Dots() {
  return (
    <div className="flex flex-col items-center">
      <img src={darkLogo} alt="" className={`h-28 w-auto sm:h-36 ${enter}`} />
      <div className="mt-8 flex gap-3">
        {palette.map((c, i) => (
          <span
            key={c}
            className="size-3 animate-[ld-dot_1.1s_ease-in-out_infinite] rounded-full"
            style={{ background: c, animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
    </div>
  )
}

/** 3. Printing press: a sheet feeds out of a printer, lines print onto it. */
function Press() {
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-56 w-56">
        <div className="absolute inset-x-0 top-0 z-10 h-16 rounded-xl border border-white/20 bg-white/10 backdrop-blur">
          <div className="absolute inset-x-6 bottom-3 h-1.5 rounded-full bg-black/50" />
          <div className="absolute top-3 right-4 flex gap-1.5">
            {palette.map((c) => (
              <span key={c} className="size-2 rounded-full" style={{ background: c }} />
            ))}
          </div>
        </div>
        <div className="absolute inset-x-6 top-[3.6rem] h-48 overflow-hidden">
          <div className="animate-[ld-sheet_2.4s_cubic-bezier(0.5,0,0.2,1)_infinite] rounded-b-md bg-paper p-4 shadow-xl">
            <img src={lightLogo} alt="" className="mx-auto h-10 w-auto" />
            {[100, 85, 92, 60].map((w, i) => (
              <div
                key={i}
                className="mt-3 h-1.5 origin-left animate-[ld-line_2.4s_ease-in-out_infinite] rounded-full bg-ink/15"
                style={{ width: `${w}%`, animationDelay: `${i * 0.18}s` }}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-[0.7rem] tracking-[0.35em] text-paper/60 uppercase">Printing…</p>
    </div>
  )
}

/** 4. CMYK registration: four process colours slide into alignment. Light theme. */
function Cmyk() {
  const inks = [
    { c: '#00aeef', k: 'a' },
    { c: '#ec008c', k: 'b' },
    { c: '#fff200', k: 'c' },
    { c: '#231f20', k: 'd' },
  ]
  return (
    <div className="flex flex-col items-center">
      <div className="relative size-44">
        <span className="absolute top-1/2 left-0 h-px w-full bg-ink/25" />
        <span className="absolute top-0 left-1/2 h-full w-px bg-ink/25" />
        {inks.map(({ c, k }) => (
          <span
            key={k}
            className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-multiply"
            style={{ background: c, animation: `ld-cmyk-${k} 2.6s ease-in-out infinite` }}
          />
        ))}
      </div>
      <img src={lightLogo} alt="" className="mt-6 h-12 w-auto animate-pulse" />
      <p className="mt-3 text-[0.7rem] tracking-[0.35em] text-ink/50 uppercase">Aligning colours</p>
    </div>
  )
}

/** 5. Ink ripple: gold rings spread from the logo like drops of ink. */
function Ripple() {
  return (
    <div className="relative flex items-center justify-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute size-40 animate-[ld-ripple_3s_ease-out_infinite] rounded-full border border-brand"
          style={{ animationDelay: `${i}s` }}
        />
      ))}
      <img src={darkLogo} alt="" className={`relative h-28 w-auto sm:h-32 ${enter}`} />
    </div>
  )
}

/** 6. Ring: a five-colour progress ring around the logo. */
function Ring({ progress }: { progress: number }) {
  const r = 84
  const circ = 2 * Math.PI * r
  return (
    <div className="relative flex size-56 items-center justify-center">
      <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90">
        <defs>
          <linearGradient id="ldring" x1="0" y1="0" x2="1" y2="1">
            {palette.map((c, i) => (
              <stop key={c} offset={i / (palette.length - 1)} stopColor={c} />
            ))}
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,.12)"
          strokeWidth="5"
        />
        <circle
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="url(#ldring)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - progress / 100)}
        />
      </svg>
      <div className="flex flex-col items-center">
        <img src={darkLogo} alt="" className="h-20 w-auto" />
        <span className="mt-2 font-display text-lg tabular-nums">{progress}%</span>
      </div>
    </div>
  )
}

/** 7. Gift box: the lid lifts to reveal a glow, for the gifting theme. */
function GiftBox() {
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 160 170" className="h-44 w-44 overflow-visible">
        <polygon
          points="62,70 98,70 140,0 20,0"
          fill="#f3dc9a"
          className="origin-bottom animate-[ld-glow_2.4s_ease-in-out_infinite]"
        />
        <rect
          x="30"
          y="70"
          width="100"
          height="80"
          rx="6"
          fill="#1d1d58"
          stroke="#c9a24a"
          strokeWidth="2.5"
        />
        <rect x="72" y="70" width="16" height="80" fill="#c9a24a" />
        <g className="animate-[ld-lid_2.4s_ease-in-out_infinite]">
          <rect
            x="22"
            y="48"
            width="116"
            height="24"
            rx="5"
            fill="#23236a"
            stroke="#c9a24a"
            strokeWidth="2.5"
          />
          <rect x="72" y="48" width="16" height="24" fill="#c9a24a" />
          <ellipse cx="66" cy="42" rx="14" ry="9" fill="none" stroke="#c9a24a" strokeWidth="4" />
          <ellipse cx="94" cy="42" rx="14" ry="9" fill="none" stroke="#c9a24a" strokeWidth="4" />
        </g>
        {[
          [20, 20],
          [140, 30],
          [128, 8],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="2.5"
            fill="#f3dc9a"
            className="animate-[ld-twinkle_1.6s_ease-in-out_infinite]"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}
      </svg>
      <img src={darkLogo} alt="" className="mt-4 h-14 w-auto" />
      <p className="mt-3 text-[0.7rem] tracking-[0.35em] text-brand uppercase">
        Preparing something special
      </p>
    </div>
  )
}

/** 8. Shimmer: a clean white screen where light sweeps across the logo. Light theme. */
function Shimmer() {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <img src={lightLogo} alt="" className={`h-32 w-auto sm:h-40 ${enter}`} />
        <div
          aria-hidden
          className="absolute inset-0 animate-[ld-sweep_2s_ease-in-out_infinite]"
          style={{
            WebkitMaskImage: `url(${lightLogo})`,
            maskImage: `url(${lightLogo})`,
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            backgroundImage:
              'linear-gradient(105deg, transparent 35%, rgba(201,162,74,.95) 50%, transparent 65%)',
            backgroundSize: '250% 100%',
          }}
        />
      </div>
      <div className="mt-6 h-px w-24 bg-brand" />
      <p className="mt-4 text-[0.7rem] tracking-[0.35em] text-ink/50 uppercase">
        Design · Print · Brand
      </p>
    </div>
  )
}

export const loaderVariants: LoaderVariant[] = [
  {
    id: 1,
    name: 'Curtain',
    desc: 'Logo on a navy grid with a gold rule. Calm and corporate.',
    Component: Curtain,
  },
  {
    id: 2,
    name: 'Colour dots',
    desc: 'The five logo colours bounce in sequence under the logo.',
    ownProgress: true,
    Component: Dots,
  },
  {
    id: 3,
    name: 'Printing press',
    desc: 'A sheet feeds out of a printer and the lines print onto it.',
    Component: Press,
  },
  {
    id: 4,
    name: 'CMYK registration',
    desc: 'Cyan, magenta, yellow and black slide into alignment. Light.',
    light: true,
    Component: Cmyk,
  },
  {
    id: 5,
    name: 'Ink ripple',
    desc: 'Gold rings spread outward from the logo like ink drops.',
    Component: Ripple,
  },
  {
    id: 6,
    name: 'Colour ring',
    desc: 'A five-colour progress ring fills around the logo.',
    ownProgress: true,
    Component: Ring,
  },
  {
    id: 7,
    name: 'Gift box',
    desc: 'A gold gift box opens with a glow. Fits the gifting theme.',
    Component: GiftBox,
  },
  {
    id: 8,
    name: 'Gold shimmer',
    desc: 'White screen, a sweep of gold light crosses the logo. Light.',
    light: true,
    Component: Shimmer,
  },
]
