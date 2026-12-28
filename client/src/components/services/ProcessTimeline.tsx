import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Check, type LucideIcon, FileText, MonitorUp, Package, CircleCheck } from 'lucide-react'
import { prefersReducedMotion, useInView } from '@/hooks/use-motion'
import { CmykRule } from './CmykRule'

export interface ProcessStep {
  Icon: LucideIcon
  title: string
  text: string
}

const defaultSteps: ProcessStep[] = [
  { Icon: FileText, title: 'Tell us what you need', text: 'Share your requirements.' },
  { Icon: MonitorUp, title: 'Share your artwork', text: 'Send your artwork or design brief.' },
  { Icon: CircleCheck, title: 'Approve & we print', text: 'Approve the final proof.' },
  { Icon: Package, title: 'Collect or delivery', text: 'Pickup or delivery to your door.' },
]

// one cycle, in ms: first step lights up, the dot travels all the way, the finished state holds, then reset
const LEAD = 500
const TRAVEL = 4000
const HOLD = 1000
const RESET = 600
const CYCLE = LEAD + TRAVEL + HOLD + RESET

type Geom = { x0: number; y0: number; x1: number; y1: number; vertical: boolean }

/**
 * Four connected steps. A yellow dot travels along one continuous line from step to step, lighting each
 * icon and ticking it off. Node centres are measured from the real layout (horizontal on desktop, vertical
 * on narrow screens). The loop runs only while the section is on screen.
 */
export function ProcessTimeline({
  steps = defaultSteps,
  heading = 'From idea to finished print',
  id = 'sv-process',
}: {
  steps?: ProcessStep[]
  heading?: string
  id?: string
}) {
  const count = steps.length
  const [viewRef, visible] = useInView<HTMLElement>('0px')
  const box = useRef<HTMLDivElement>(null)
  const nodes = useRef<(HTMLSpanElement | null)[]>([])
  const fill = useRef<HTMLSpanElement>(null)
  const dot = useRef<HTMLSpanElement>(null)
  const [geom, setGeom] = useState<Geom | null>(null)
  const reduced = prefersReducedMotion()
  const elapsed = useRef(0) // time already played in the current cycle; kept across pauses

  // measure the real icon positions
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => {
      const b = el.getBoundingClientRect()
      const c = nodes.current.map((n) => {
        const r = n!.getBoundingClientRect()
        return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top] as const
      })
      const first = c[0]!
      const last = c[c.length - 1]!
      setGeom({
        x0: first[0],
        y0: first[1],
        x1: last[0],
        y1: last[1],
        vertical: Math.abs(last[1] - first[1]) > Math.abs(last[0] - first[0]),
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const g = geom
    if (!g) return
    const set = (p: number, active: number, phase: 'run' | 'reset') => {
      const f = fill.current
      const d = dot.current
      if (!f || !d) return
      const len = g.vertical ? g.y1 - g.y0 : g.x1 - g.x0
      f.style.transform = g.vertical ? `scaleY(${p})` : `scaleX(${p})`
      d.style.transform = g.vertical
        ? `translate(-50%, calc(-50% + ${p * len}px))`
        : `translate(calc(-50% + ${p * len}px), -50%)`
      d.style.opacity = phase === 'run' && p > 0 && p < 1 ? '1' : '0'
      f.dataset.phase = phase
      nodes.current.forEach((n, i) => {
        if (!n) return
        const on = i < active
        if (on !== (n.dataset.on === '1')) {
          n.dataset.on = on ? '1' : '0'
          if (on) {
            // restart the pulse
            n.classList.remove('sv-pulse')
            void n.offsetWidth
            n.classList.add('sv-pulse')
          }
        }
      })
    }
    if (reduced) {
      set(1, count, 'run')
      return
    }
    if (!visible) return
    let raf = 0
    let last = performance.now()
    const frame = (now: number) => {
      elapsed.current = (elapsed.current + (now - last)) % CYCLE
      last = now
      const c = elapsed.current
      if (c < LEAD) set(0, c > 150 ? 1 : 0, 'run')
      else if (c < LEAD + TRAVEL) {
        const p = (c - LEAD) / TRAVEL
        set(p, 1 + Math.floor(p * (count - 1) + 0.0001), 'run')
      } else if (c < LEAD + TRAVEL + HOLD) set(1, count, 'run')
      else set(0, 0, 'reset')
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [geom, visible, reduced, count])

  const track: React.CSSProperties | undefined = geom
    ? geom.vertical
      ? { left: geom.x0 - 1.5, top: geom.y0, width: 3, height: geom.y1 - geom.y0 }
      : { left: geom.x0, top: geom.y0 - 1.5, width: geom.x1 - geom.x0, height: 3 }
    : { display: 'none' }

  return (
    <section ref={viewRef} aria-labelledby={id} className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <h2 id={id} className="text-3xl font-extrabold text-[#101a31] md:text-4xl">
            {heading}
          </h2>
          <CmykRule className="mx-auto mt-3" />
        </div>
        <div ref={box} className="relative mx-auto mt-12 max-w-5xl">
          {/* one continuous line through every icon centre */}
          <span aria-hidden className="absolute rounded-full bg-[#e2d8c9]" style={track}>
            <span
              ref={fill}
              className="sv-fill absolute inset-0 rounded-full bg-[#c4a46c]"
              style={{
                transformOrigin: 'top left',
                transform: geom?.vertical ? 'scaleY(0)' : 'scaleX(0)',
              }}
            />
          </span>
          <span
            ref={dot}
            aria-hidden
            className="absolute z-10 size-3 rounded-full bg-[#c4a46c] opacity-0 shadow-[0_0_0_4px_rgba(196,164,108,.28)]"
            style={{ left: geom?.x0, top: geom?.y0 }}
          />
          <ol
            className={`relative z-[1] grid gap-10 max-md:justify-items-start md:gap-4 ${count === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'}`}
          >
            {steps.map(({ Icon, title, text }, i) => (
              <li
                key={title}
                className="flex items-center gap-5 md:flex-col md:gap-0 md:text-center"
              >
                <span
                  ref={(el) => {
                    nodes.current[i] = el
                  }}
                  data-on={reduced ? '1' : '0'}
                  className="sv-node relative flex size-[72px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#e2d8c9] bg-[#f2ebe1] text-[#101a31]"
                >
                  <Icon className="size-7" strokeWidth={1.6} />
                  <span
                    aria-hidden
                    className="sv-check absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-[#23875C] text-white"
                  >
                    <Check className="size-3" strokeWidth={3.5} />
                  </span>
                </span>
                <div className="md:mt-5">
                  <h3 className="text-base font-bold text-[#101a31]">{title}</h3>
                  <p className="mt-1 text-sm text-[#68635d]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
