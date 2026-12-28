import { useCallback, useEffect, useRef, useState } from 'react'
import type { createBrowserRouter } from 'react-router-dom'
import { LOGO_PAD, TOTAL_MS, drawFrame, loadHalftone, type Halftone } from '@/lib/halftone'

/**
 * Global page loader (Halftone Bloom). One instance lives above the whole app and covers the page
 *  - when the site first opens and when it is reloaded, and
 *  - on every in-app page change (menu, links, cards, Back / Forward).
 * It fades out only once the destination page is ready. Same animation everywhere, different speed.
 */
type AppRouter = ReturnType<typeof createBrowserRouter>
type Mode = 'initial' | 'reload' | 'nav'

const SPEED: Record<Mode, number> = { initial: 0.95, reload: 0.7, nav: 0.4 } // timeline scale (1 = 2.1 s)
const FADE_MS: Record<Mode, number> = { initial: 450, reload: 400, nav: 300 }
const HOLD_MS = 90 // completed logo stays this long once everything is ready
const MAX_WAIT_MS: Record<Mode, number> = { initial: 8000, reload: 8000, nav: 4500 } // never stay stuck
const IMAGE_WAIT_MS = 1500 // how long above-the-fold images may delay the reveal

function openingMode(): Mode {
  const nav = performance.getEntriesByType?.('navigation')[0] as
    PerformanceNavigationTiming | undefined
  return nav?.type === 'reload' ? 'reload' : 'initial'
}

function reducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

/** True when the destination page's essential content is there: route code, fonts and visible images. */
function pageReady(mode: Mode, elapsed: number, fontsReady: boolean) {
  if (document.querySelector('[data-route-pending]')) return false
  if (!fontsReady) return false
  if (mode !== 'nav' && document.readyState !== 'complete') return false
  if (elapsed < IMAGE_WAIT_MS) {
    for (const img of Array.from(document.images)) {
      if (img.complete) continue
      const r = img.getBoundingClientRect()
      if (r.width > 0 && r.top < window.innerHeight && r.bottom > 0) return false
    }
  }
  return true
}

function LoaderRun({
  id,
  mode,
  onHide,
  onGone,
}: {
  id: number
  mode: Mode
  onHide: () => void
  onGone: (id: number) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const w = window.innerWidth < 640 ? 180 : 240
    const speed = SPEED[mode]
    const timers: number[] = []
    let raf = 0
    let poll = 0
    let dead = false
    let animDone = false
    let revealed = false
    let fontsReady = document.fonts?.status === 'loaded' || !document.fonts
    const start = performance.now()
    ;(window as unknown as { __phReady?: boolean }).__phReady = false
    if (!fontsReady)
      void document.fonts.ready.then(
        () => (fontsReady = true),
        () => (fontsReady = true),
      )

    const reveal = () => {
      if (revealed || dead) return
      revealed = true
      window.clearInterval(poll)
      ;(window as unknown as { __phReady?: boolean }).__phReady = true
      window.dispatchEvent(new Event('ph:ready'))
      setHiding(true)
      onHide()
      timers.push(window.setTimeout(() => onGone(id), FADE_MS[mode] + 40))
    }
    // after the animation has completed, reveal as soon as the page is ready (or the safety cap is hit)
    const check = () => {
      if (!animDone || revealed) return
      const elapsed = performance.now() - start
      if (pageReady(mode, elapsed, fontsReady) || elapsed > MAX_WAIT_MS[mode]) {
        window.clearInterval(poll)
        timers.push(window.setTimeout(reveal, HOLD_MS))
      }
    }
    const animFinished = () => {
      animDone = true
      check()
      poll = window.setInterval(check, 60)
    }
    // hard stop, even if the logo never loads
    timers.push(window.setTimeout(reveal, MAX_WAIT_MS[mode] + 1500))

    void loadHalftone(w).then(
      (ht: Halftone) => {
        const canvas = canvasRef.current
        if (dead || !canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return animFinished()
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const W = ht.w + LOGO_PAD * 2
        const H = ht.h + LOGO_PAD * 2
        canvas.width = Math.round(W * dpr)
        canvas.height = Math.round(H * dpr)
        canvas.style.width = `${W}px`
        canvas.style.height = `${H}px`
        ctx.setTransform(dpr, 0, 0, dpr, LOGO_PAD * dpr, LOGO_PAD * dpr)
        if (reducedMotion()) {
          drawFrame(ctx, ht, TOTAL_MS * speed, speed) // the finished logo, no movement
          timers.push(window.setTimeout(animFinished, 250))
          return
        }
        const t0 = performance.now()
        const frame = (now: number) => {
          if (dead) return
          const t = Math.min(now - t0, TOTAL_MS * speed)
          drawFrame(ctx, ht, t, speed)
          if (t < TOTAL_MS * speed) raf = requestAnimationFrame(frame)
          else animFinished()
        }
        raf = requestAnimationFrame(frame)
      },
      () => animFinished(), // no logo: just wait for the page
    )

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      window.clearInterval(poll)
      timers.forEach(window.clearTimeout)
    }
  }, [id, mode, onHide, onGone])

  return (
    <div
      role="status"
      aria-label="Loading Print Hub"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-pearl ${hiding ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      style={{ transition: hiding ? `opacity ${FADE_MS[mode]}ms ease` : 'none' }}
    >
      <canvas ref={canvasRef} aria-hidden />
    </div>
  )
}

export function Loader({ router }: { router: AppRouter }) {
  // the opening run is mounted with the first render, so the page is never visible before it
  const [run, setRun] = useState<{ id: number; mode: Mode; hiding: boolean } | null>(() => ({
    id: 1,
    mode: openingMode(),
    hiding: false,
  }))
  const nextId = useRef(2)

  // keep the page from scrolling underneath the loader
  useEffect(() => {
    if (!run) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [run])

  // start a run on every real page change (path change, incl. Back / Forward); same-page links are ignored
  useEffect(() => {
    let path = router.state.location.pathname
    return router.subscribe((state) => {
      const next = state.location.pathname
      if (next === path) return
      path = next
      // a run that is already covering the page keeps covering it; one that is fading out is replaced
      setRun((cur) =>
        cur && !cur.hiding ? cur : { id: nextId.current++, mode: 'nav', hiding: false },
      )
    })
  }, [router])

  const onHide = useCallback(() => {
    setRun((cur) => (cur && !cur.hiding ? { ...cur, hiding: true } : cur))
  }, [])
  const onGone = useCallback((id: number) => {
    setRun((cur) => (cur && cur.id === id ? null : cur))
  }, [])

  if (!run) return null
  return <LoaderRun key={run.id} id={run.id} mode={run.mode} onHide={onHide} onGone={onGone} />
}
