import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import { HeroArt } from '@/components/home/HeroArt'
import { prefersReducedMotion, useInView } from '@/hooks/use-motion'
import { cn } from '@/lib/utils'

export type HeroImage = { src: string; alt: string; position?: string }

const FADE_MS = 1200 // crossfade
const FIRST_HOLD_MS = 6000 // first image is held this long before the first crossfade
const CYCLE_MS = 7200 // then one image every 7.2 s: 6 s still + 1.2 s crossfade
const ZOOM = 1.03

/**
 * Full-width hero: text on the left, artwork behind on the right. With two or three images the
 * artwork crossfades (opacity only) with a slow 1.00 to 1.03 zoom. Text and buttons never move.
 * Autoplay pauses off-screen, in a hidden tab, on the pause button, and is off for reduced motion.
 */
export function HeroCarousel({ images, children }: { images: HeroImage[]; children: ReactNode }) {
  const n = images.length
  const [ref, inView] = useInView<HTMLElement>('0px')
  const [reduced] = useState(prefersReducedMotion)
  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [tabHidden, setTabHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden,
  )
  const [zooming, setZooming] = useState(false)
  const advanced = useRef(false)
  const cleanup = useRef(0)

  const go = useCallback(
    (to: number) => {
      if (to === cur) return
      advanced.current = true
      setPrev(cur)
      setCur(to)
      window.clearTimeout(cleanup.current)
      cleanup.current = window.setTimeout(() => setPrev(null), FADE_MS + 60)
    },
    [cur],
  )

  // start the zoom one frame after mount so the first image animates from 1.00
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setZooming(true))
    return () => window.cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(() => () => window.clearTimeout(cleanup.current), [])

  // load the other images quietly once the page has finished loading
  useEffect(() => {
    const rest = images.slice(1).map((i) => i.src)
    if (!rest.length) return
    let t = 0
    const warm = () => {
      t = window.setTimeout(() => {
        rest.forEach((src) => {
          const im = new Image()
          im.decoding = 'async'
          im.src = src
        })
      }, 400)
    }
    if (document.readyState === 'complete') warm()
    else window.addEventListener('load', warm, { once: true })
    return () => {
      window.removeEventListener('load', warm)
      window.clearTimeout(t)
    }
  }, [images])

  const playing = n > 1 && !reduced && !paused && inView && !tabHidden
  useEffect(() => {
    if (!playing) return
    const t = window.setTimeout(
      () => go((cur + 1) % n),
      advanced.current ? CYCLE_MS : FIRST_HOLD_MS,
    )
    return () => window.clearTimeout(t)
  }, [playing, cur, n, go])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-pearl lg:h-[34rem]">
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-center px-4 pt-8 pb-6 sm:px-6 lg:h-full lg:px-10 lg:py-10">
        <div className="max-w-[34rem]">
          {children}
          {n > 1 && (
            <div className="mt-8 flex items-center gap-3">
              <div role="group" aria-label="Hero images" className="flex items-center">
                {images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    aria-label={`Show image ${i + 1} of ${n}`}
                    aria-current={i === cur}
                    onClick={() => go(i)}
                    className="group flex h-6 items-center justify-center px-1 outline-none"
                  >
                    <span
                      className={cn(
                        'block rounded-full transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-brand group-focus-visible:ring-offset-2',
                        i === cur
                          ? 'h-[3px] w-8 bg-brand'
                          : 'size-2 bg-stone group-hover:bg-brand/60',
                      )}
                    />
                  </button>
                ))}
              </div>
              {!reduced && (
                <button
                  type="button"
                  aria-label={paused ? 'Play hero animation' : 'Pause hero animation'}
                  onClick={() => setPaused((p) => !p)}
                  className="flex size-7 items-center justify-center rounded-full text-navy/60 transition-colors duration-200 outline-none hover:text-navy focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* artwork: behind the text on desktop, below it on tablet and phone */}
      <div className="relative h-72 sm:h-96 lg:absolute lg:inset-0 lg:z-0 lg:h-auto">
        {n === 0 ? (
          <div className="flex size-full items-center justify-end lg:pr-[4%]">
            <div className="w-full max-w-[42rem] lg:w-[52%]">
              <HeroArt animate={false} className="max-h-full" />
            </div>
          </div>
        ) : (
          images.map((img, i) => {
            const state = i === cur ? 'cur' : i === prev ? 'prev' : 'off'
            const scale = !reduced && zooming && state !== 'off' ? ZOOM : 1
            return (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={1600}
                height={900}
                decoding="async"
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'low'}
                aria-hidden={state === 'off' || undefined}
                className="absolute inset-0 size-full max-w-none object-cover will-change-[opacity,transform]"
                style={{
                  objectPosition: img.position ?? '85% 60%',
                  opacity: state === 'off' ? 0 : 1,
                  zIndex: state === 'cur' ? 2 : state === 'prev' ? 1 : 0,
                  transform: `scale(${scale})`,
                  transformOrigin: '70% 55%',
                  transition: reduced
                    ? 'opacity 300ms ease'
                    : state === 'cur'
                      ? `opacity ${FADE_MS}ms ease, transform ${CYCLE_MS}ms linear`
                      : state === 'prev'
                        ? `transform ${CYCLE_MS}ms linear`
                        : 'none',
                }}
              />
            )
          })
        )}
        {/* ivory feather so the artwork melts into the page behind the text (no dark overlay) */}
        <div className="pointer-events-none absolute inset-0 z-[3] hidden bg-[linear-gradient(to_right,#faf7f0_30%,rgba(250,247,240,.55)_42%,rgba(250,247,240,0)_58%)] lg:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-10 bg-gradient-to-b from-pearl to-transparent lg:hidden" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-8 bg-gradient-to-t from-pearl/80 to-transparent" />
      </div>
    </section>
  )
}
