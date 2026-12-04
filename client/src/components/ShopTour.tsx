import { useEffect, useState } from 'react'
import { ArrowRight, MapPin, Pause, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '@/components/sections'
import { SmartImg, palette } from '@/components/fx'
import { buttonVariants } from '@/components/ui/button-variants'
import { business } from '@/content/business'
import { imageUrl, shopTour } from '@/content/images'
import { cn } from '@/lib/utils'

/** Guided "walk through the shop" gallery. Swap the photos in content/images.ts for real ones. */
export function ShopTour() {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setI((n) => (n + 1) % shopTour.length), 5500)
    return () => window.clearInterval(id)
  }, [playing, i])

  const stop = shopTour[i]!
  const accent = palette[i % palette.length]

  return (
    <section id="shop-tour" className="relative overflow-hidden bg-ink py-16 text-paper md:py-24">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-60" />
      <div className="container-page relative">
        <div className="[&_h2]:text-paper [&_p]:text-paper/70 [&_p:first-child]:!text-brand">
          <SectionHeading eyebrow="Shop tour" title="Step inside Print Hub">
            Take a quick walk through our shop in Al Danah, from the front counter to the print
            floor, and see where your job comes to life.
          </SectionHeading>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <div className="relative overflow-hidden flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[26rem] lg:flex-1">
              {shopTour.map((s, idx) => (
                <SmartImg
                  key={s.title}
                  local={s.local}
                  fallback={imageUrl(s.src, 1200, 750)}
                  alt={s.alt}
                  loading="lazy"
                  className={cn(
                    'absolute inset-0 size-full object-cover transition-all duration-[900ms] ease-out',
                    idx === i ? 'scale-100 opacity-100' : 'scale-110 opacity-0',
                  )}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <span
                className="absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold text-ink"
                style={{ background: accent }}
              >
                Stop {i + 1} of {shopTour.length}
              </span>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause tour' : 'Play tour'}
                className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-black/60 backdrop-blur hover:bg-brand"
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <h3 key={stop.title} className="animate-fade-up text-2xl font-semibold sm:text-3xl">
                  {stop.title}
                </h3>
                <p
                  key={stop.text}
                  className="mt-1 max-w-lg animate-fade-up text-sm text-paper/80 sm:text-base"
                >
                  {stop.text}
                </p>
              </div>
            </div>
            <div className="h-1 w-full bg-white/10">
              <div
                key={`${i}-${playing}`}
                className={cn('h-full', playing && 'animate-[loader-bar_5.5s_linear_forwards]')}
                style={{ background: accent, width: playing ? undefined : '100%' }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-1">
              {shopTour.map((s, idx) => (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => {
                      setI(idx)
                      setPlaying(false)
                    }}
                    aria-current={idx === i}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-all lg:p-3',
                      idx === i
                        ? 'border-brand bg-white/10'
                        : 'border-white/10 bg-white/5 hover:border-white/30',
                    )}
                  >
                    <SmartImg
                      local={s.local}
                      fallback={imageUrl(s.src, 160, 120)}
                      alt=""
                      loading="lazy"
                      className="hidden size-14 shrink-0 rounded-lg object-cover sm:block"
                    />
                    <span className="min-w-0">
                      <span
                        className="block text-[0.65rem] tracking-widest uppercase"
                        style={{ color: palette[idx % palette.length] }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="block truncate text-sm font-semibold">{s.title}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-2 rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="flex items-start gap-2 text-sm text-paper/75">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>{business.addressLines.join(', ')}</span>
              </p>
              <Link
                to="/contact"
                className={buttonVariants({ className: 'mt-4 w-full sm:w-auto' })}
              >
                Visit us <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
