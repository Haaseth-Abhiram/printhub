import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button-variants'
import { cn } from '@/lib/utils'

/** The entrance sequence plays once per page load, not on every return to the home route. */
let introPlayed = false

export function Hero() {
  const [intro] = useState(() => {
    const first = !introPlayed
    introPlayed = true
    return first
  })
  const enter = (delay: number) =>
    intro ? { className: 'animate-fade-up', style: { animationDelay: `${delay}ms` } } : {}

  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-pearl xl:block xl:h-[clamp(600px,44vw,680px)]">
      <img
        src="/images/heroes/hero-home.webp"
        width={1672}
        height={941}
        alt="Navy gift box with gold ribbon, embossed gold-edged cards, printed brochure, notebook and branded gift bag against an Abu Dhabi skyline"
        fetchPriority="high"
        decoding="async"
        className={cn(
          'ph-hero-img pointer-events-none order-2 aspect-[4/3] w-full object-cover object-[72%_50%] sm:aspect-[16/9] xl:absolute xl:inset-y-0 xl:right-0 xl:-z-10 xl:aspect-[1672/941] xl:h-full xl:w-auto xl:max-w-none',
          intro && 'ph-hero-img-in',
        )}
      />

      <div className="home-container flex flex-col xl:h-full xl:justify-center">
        <div className="max-w-xl py-10 sm:py-12 xl:max-w-[30rem] xl:py-0 2xl:max-w-[34rem]">
          <h1
            className={cn(
              'text-[2.5rem] leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl xl:text-[clamp(2.7rem,3.6vw,4.4rem)]',
              enter(0).className,
            )}
            style={enter(0).style}
          >
            Make your brand impossible to{' '}
            <span className="relative inline-block whitespace-nowrap">
              ignore.
              <span
                aria-hidden
                className={cn(
                  'absolute inset-x-0 -bottom-1 h-[0.14em] origin-left rounded-full bg-brand',
                  intro && 'ph-hero-underline',
                )}
              />
            </span>
          </h1>
          <p
            className={cn(
              'mt-5 max-w-md text-lg leading-snug text-muted-foreground sm:text-xl',
              enter(250).className,
            )}
            style={enter(250).style}
          >
            Printing, branding &amp; corporate gifting in Abu Dhabi.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/services"
              style={enter(400).style}
              className={buttonVariants({
                size: 'lg',
                className: cn(
                  'ph-arrow-btn rounded-lg bg-navy px-6 font-semibold text-pearl transition-colors duration-300 hover:bg-brand hover:text-navy',
                  enter(400).className,
                ),
              })}
            >
              Explore services <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/quote"
              style={enter(520).style}
              className={buttonVariants({
                variant: 'outline',
                size: 'lg',
                className: cn(
                  'ph-arrow-btn rounded-lg border-brand bg-transparent px-6 font-semibold text-navy transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-navy',
                  enter(520).className,
                ),
              })}
            >
              Get a quote <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
