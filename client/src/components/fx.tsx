import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/** The five spot colours of the Print Hub logo. */
export const palette = ['#f05a2b', '#f7941d', '#e5128c', '#8dc63f', '#27aae1']

/** Thin multi-colour bar echoing the logo. */
export function BrandStrip({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('flex h-1 w-full', className)}>
      {['#00a9df', '#ec008c', '#ffd200'].map((c) => (
        <span key={c} className="flex-1" style={{ background: c }} />
      ))}
    </div>
  )
}

/** Horizontal scroll progress, drawn in the logo colours. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
      <div ref={ref} className="h-full origin-left scale-x-0">
        <BrandStrip className="h-full" />
      </div>
    </div>
  )
}

/** Cycles through words with a slide-up swap. */
export function RotatingWord({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), interval)
    return () => window.clearInterval(id)
  }, [words.length, interval])
  return (
    <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
      <span
        key={i}
        className="text-shine inline-block animate-[word-in_0.6s_cubic-bezier(0.22,1,0.36,1)_both]"
      >
        {words[i]}
      </span>
    </span>
  )
}

/** Counts up to `to` once visible. Non-numeric values should not use this. */
export function CountUp({ to, duration = 1400 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(() => (typeof IntersectionObserver === 'undefined' ? to : 0))
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    if (typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return
      obs.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1)
        setN(Math.round((1 - Math.pow(1 - t, 3)) * to))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    obs.observe(el)
    return () => {
      obs.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, duration])
  return <span ref={ref}>{n}</span>
}

/** Infinite horizontal ticker. */
export function Marquee({ items }: { items: string[] }) {
  const row = (
    <ul className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((t, i) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-2xl text-paper/90 md:text-3xl">{t}</span>
          <span
            className="size-2.5 rounded-full"
            style={{ background: palette[i % palette.length] }}
          />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="group flex overflow-hidden bg-ink py-7 select-none" aria-hidden>
      <div className="flex animate-[marquee_38s_linear_infinite] group-hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  )
}

/** Mouse-tracking tilt card for the hero visual. */
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
  }
  const leave = () => {
    if (ref.current) ref.current.style.transform = ''
  }
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className={cn('transition-transform duration-300 ease-out will-change-transform', className)}
    >
      {children}
    </div>
  )
}

/** Shows a local photo if it exists (e.g. /images/shop/counter.jpg), otherwise the stock fallback. */
export function SmartImg({
  local,
  fallback,
  alt,
  className,
  loading,
  fetchPriority,
}: {
  local: string
  fallback: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
}) {
  const [src, setSrc] = useState(local)
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={() => src !== fallback && setSrc(fallback)}
    />
  )
}
