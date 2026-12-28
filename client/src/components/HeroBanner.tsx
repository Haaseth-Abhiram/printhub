import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button-variants'
import { cn } from '@/lib/utils'
import { MerchShowcase } from './MerchShowcase'

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=max&q=80&w=2000`

type Slide = {
  title: string
  sub: string
  image: string
  alt: string
  focus: string
  collage?: boolean
}

const slides: Slide[] = [
  {
    title: 'Custom printing on T-shirts.',
    sub: 'T-shirt & apparel printing',
    image: photo('1456456496250-d5e7c0a9b44d'),
    alt: 'Screen printing a design onto fabric',
    focus: '70% 50%',
  },
  {
    title: 'T-shirts, mugs, bottles, pens & diaries.',
    sub: 'Custom branded merchandise',
    image: '',
    alt: 'T-shirt, mug, diary, bottle and pen printed with custom branding',
    focus: '50% 50%',
    collage: true,
  },
  {
    title: 'Branding on electronic gadgets.',
    sub: 'Headphones, speakers & smart accessories',
    image: photo('1609081219090-a6d81d3085bf'),
    alt: 'Headphones and earbuds on an orange background',
    focus: '65% 50%',
  },
]

/** Full-bleed slider like a showcase banner: one complete photo per slide, text on the left. */
export function HeroBanner() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % slides.length), 6500)
    return () => window.clearInterval(id)
  }, [i])
  const go = (n: number) => setI((n + slides.length) % slides.length)

  return (
    <section
      aria-roledescription="carousel"
      className="relative isolate flex min-h-[34rem] items-center overflow-hidden bg-[#101a31] text-paper md:min-h-[calc(100svh-7.5rem)] lg:max-h-[52rem]"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_30%,#2a2a7a_0%,#14143f_45%,#0b1327_100%)]"
      />

      {slides.map((s, idx) =>
        s.collage ? null : (
          <img
            key={s.title}
            src={s.image}
            alt={idx === i ? s.alt : ''}
            aria-hidden={idx !== i}
            fetchPriority={idx === 0 ? 'high' : 'auto'}
            className={cn(
              'absolute inset-0 size-full object-cover transition-opacity duration-[1200ms]',
              idx === i ? 'animate-[kenburns_9s_ease-out_forwards] opacity-100' : 'opacity-0',
            )}
            style={{ objectPosition: s.focus }}
          />
        ),
      )}

      <div
        aria-hidden={!slides[i]!.collage}
        className={cn(
          'absolute inset-y-0 right-0 left-0 flex items-center justify-center p-4 transition-opacity duration-[1200ms] sm:p-8 lg:left-auto lg:w-[64%] lg:py-6 lg:pr-20',
          slides[i]!.collage ? 'opacity-25 lg:opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <MerchShowcase active={!!slides[i]!.collage} className="w-full max-w-[44rem]" />
      </div>

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[#101a31] from-0% via-[#101a31]/75 via-35% to-[#101a31]/0 to-70%"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#101a31]/50 via-transparent to-transparent"
      />

      <div className="container-page relative z-10 py-16">
        <div key={i} className="max-w-[34rem] lg:pl-14" aria-live="polite">
          <h1 className="animate-fade-up text-[2.2rem] leading-[1.12] font-bold sm:text-5xl lg:text-[3rem] xl:text-[3.3rem]">
            {slides[i]!.title}
          </h1>
          <p className="mt-6 animate-fade-up text-sm font-medium tracking-[0.2em] text-paper/90 uppercase [animation-delay:150ms] sm:text-base">
            {slides[i]!.sub}
          </p>
          <span className="mt-6 block h-0.5 w-16 animate-fade-up bg-brand [animation-delay:250ms]" />
          <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:350ms]">
            <Link
              to="/quote"
              className={buttonVariants({ size: 'lg', className: 'rounded-full px-8' })}
            >
              Get a quote <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/services"
              className={buttonVariants({
                variant: 'outline',
                size: 'lg',
                className: 'rounded-full px-8 text-paper hover:bg-white/10',
              })}
            >
              Our services
            </Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(i - 1)}
        className="absolute bottom-3 left-3 z-20 flex size-11 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur transition hover:bg-brand hover:text-ink sm:left-6 sm:size-14"
      >
        <ChevronLeft className="size-6" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(i + 1)}
        className="absolute right-3 bottom-3 z-20 flex size-11 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur transition hover:bg-brand hover:text-ink sm:right-6 sm:size-14"
      >
        <ChevronRight className="size-6" />
      </button>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center gap-2.5">
        {slides.map((s, idx) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            aria-current={idx === i}
            onClick={() => setI(idx)}
            className={cn(
              'pointer-events-auto relative h-2.5 overflow-hidden rounded-full transition-all duration-500',
              idx === i ? 'w-12 bg-white/30' : 'w-2.5 bg-white/50 hover:bg-white/80',
            )}
          >
            {idx === i && (
              <span
                key={i}
                className="absolute inset-0 origin-left animate-[bar-fill_6.5s_linear_forwards] rounded-full bg-brand"
              />
            )}
          </button>
        ))}
      </div>
    </section>
  )
}
