import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/hooks/use-motion'

/** Facts as already published on the site (see the previous Services page and the footer opening hours). */
export interface StatItem {
  value: number | null
  text: string
  suffix: string
  label: string
  accent: string
}
const defaultStats: StatItem[] = [
  { value: 10, text: '', suffix: '+', label: 'Print & branding services', accent: '#00A9E0' },
  { value: 24, text: '', suffix: 'h', label: 'Typical quote turnaround', accent: '#EC008C' },
  { value: null, text: 'Free', suffix: '', label: 'Design help and proofs', accent: '#c4a46c' },
  { value: 7, text: '', suffix: ' days', label: 'Open every day', accent: '#00A9E0' },
]

const COUNT_MS = 1100

/** Values appear one after another when the strip scrolls into view; numbers count up once. */
export function StatsStrip({ stats = defaultStats }: { stats?: StatItem[] }) {
  const ref = useRef<HTMLDListElement>(null)
  const [shown, setShown] = useState(() => prefersReducedMotion())
  const [n, setN] = useState<number[]>(() =>
    prefersReducedMotion() ? stats.map((s) => s.value ?? 0) : stats.map(() => 0),
  )

  useEffect(() => {
    const el = ref.current
    if (!el || shown) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [shown])

  useEffect(() => {
    if (!shown || prefersReducedMotion()) return
    let raf = 0
    const t0 = performance.now()
    const frame = (now: number) => {
      const out = stats.map((s, i) => {
        const k = Math.min(1, Math.max(0, (now - t0 - i * 160) / COUNT_MS))
        return Math.round((s.value ?? 0) * (1 - Math.pow(1 - k, 3)))
      })
      setN(out)
      if (now - t0 < COUNT_MS + stats.length * 160) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [shown, stats])

  return (
    <section className="bg-white pb-6 md:pb-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <dl
          ref={ref}
          className="grid grid-cols-2 rounded-2xl bg-white shadow-[0_10px_34px_-14px_rgba(16,26,49,.25)] ring-1 ring-[#e2d8c9] md:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="relative px-4 py-6 text-center max-md:odd:border-r max-md:[&:nth-child(-n+2)]:border-b md:py-7 md:[&:not(:first-child)]:border-l border-[#e2d8c9]"
            >
              <dt
                className="font-display text-3xl font-extrabold text-[#101a31] transition-opacity duration-500 md:text-4xl"
                style={{ opacity: shown ? 1 : 0, transitionDelay: `${i * 160}ms` }}
              >
                {s.value === null ? s.text : `${n[i]}${s.suffix}`}
              </dt>
              <dd
                className="mt-1 text-sm text-[#68635d] transition-opacity duration-500"
                style={{ opacity: shown ? 1 : 0, transitionDelay: `${i * 160 + 120}ms` }}
              >
                {s.label}
              </dd>
              <span
                aria-hidden
                className="mx-auto mt-3 block h-[3px] w-9 rounded-full"
                style={{ background: s.accent }}
              />
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
