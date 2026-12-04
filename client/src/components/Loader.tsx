import { useEffect, useState } from 'react'
import { BrandStrip } from '@/components/fx'
import { loaderExits } from '@/components/loaders/exits'
import { loaderVariants } from '@/components/loaders/variants'
import { cn } from '@/lib/utils'

const MIN_MS = 1800
const MAX_MS = 6000
/** Default loader. Preview any option on the site with ?loader=1..8, or all at /loaders. */
const DEFAULT_VARIANT = 2
/** Default exit animation. Preview with ?exit=1..6, or at /loaders. */
const DEFAULT_EXIT = 1

function pickExit() {
  const n = Number(new URLSearchParams(window.location.search).get('exit'))
  return loaderExits.find((x) => x.id === n) ?? loaderExits[DEFAULT_EXIT - 1]!
}

function pickVariant() {
  const n = Number(new URLSearchParams(window.location.search).get('loader'))
  return loaderVariants.find((v) => v.id === n) ?? loaderVariants[DEFAULT_VARIANT - 1]!
}

/** Full-screen branded splash on every full page load. Finishes once the page and fonts are ready. */
export function Loader() {
  const [variant] = useState(pickVariant)
  const [exit] = useState(pickExit)
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'show' | 'hide' | 'gone'>('show')

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    let ready = false
    let p = 0
    let leaving = false
    const timers: number[] = []
    const start = Date.now()

    const markReady = () => {
      ready = true
    }
    const whenLoaded = () =>
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((res) => window.addEventListener('load', () => res(), { once: true }))
    Promise.all([whenLoaded(), document.fonts?.ready ?? Promise.resolve()]).then(
      markReady,
      markReady,
    )

    const id = window.setInterval(() => {
      const elapsed = Date.now() - start
      const canFinish = (ready && elapsed >= MIN_MS) || elapsed >= MAX_MS
      p = canFinish ? p + (100 - p) * 0.3 : p + (92 - p) * 0.05
      setProgress(Math.min(100, Math.round(p)))
      if (canFinish && p > 99.4 && !leaving) {
        leaving = true
        setProgress(100)
        window.clearInterval(id)
        timers.push(
          window.setTimeout(() => {
            setPhase('hide')
            ;(window as unknown as { __phReady?: boolean }).__phReady = true
            window.dispatchEvent(new Event('ph:ready'))
          }, 300),
        )
        timers.push(window.setTimeout(() => setPhase('gone'), 300 + exit.ms))
      }
    }, 30)

    return () => {
      window.clearInterval(id)
      timers.forEach(window.clearTimeout)
    }
  }, [exit.ms])

  useEffect(() => {
    if (phase === 'gone') document.body.style.overflow = ''
  }, [phase])

  if (phase === 'gone') return null
  const { Component, light, ownProgress } = variant

  return (
    <div
      role="status"
      aria-label="Loading Print Hub"
      className={cn(
        'fixed inset-0 z-[100] flex flex-col',
        light ? 'bg-paper text-ink' : 'bg-ink text-paper',
        phase === 'hide' && `ld-exit-${exit.id} pointer-events-none`,
      )}
    >
      {!light && <div aria-hidden className="loader-grid absolute inset-0" />}
      <div className="ld-content relative flex flex-1 items-center justify-center px-6">
        <Component progress={progress} />
      </div>
      {!ownProgress && (
        <div className="container-page relative pb-8 sm:pb-10">
          <div className="mb-3 flex items-baseline justify-between text-xs tracking-widest uppercase opacity-60">
            <span>Loading</span>
            <span className="font-display text-2xl tracking-normal tabular-nums opacity-100">
              {String(progress).padStart(2, '0')}
              <span className="text-brand">%</span>
            </span>
          </div>
          <div className={cn('h-0.5 w-full', light ? 'bg-ink/10' : 'bg-white/15')}>
            <div className="h-full" style={{ width: `${progress}%` }}>
              <BrandStrip className="h-full" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
