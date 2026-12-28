import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button-variants'
import { cn } from '@/lib/utils'

/** The entrance sequence plays once per page load. */
let introPlayed = false

export function GiftHero() {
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
        src="/images/heroes/hero-gifting.webp"
        width={1672}
        height={941}
        alt="Navy gift box with notebook and pen, gold-ribboned gifts, tumbler, bottle, tote bag and wireless charger on stone steps beside an Abu Dhabi arch"
        fetchPriority="high"
        decoding="async"
        className={cn(
          'ph-hero-img pointer-events-none order-2 aspect-[4/3] w-full object-cover object-[72%_50%] sm:aspect-[16/9] xl:absolute xl:inset-y-0 xl:right-0 xl:-z-10 xl:aspect-[1672/941] xl:h-full xl:w-auto xl:max-w-none',
          intro && 'ph-hero-img-in',
        )}
      />

      <div className="home-wrap flex flex-col xl:h-full xl:justify-center">
        <div className="max-w-xl py-10 sm:py-12 xl:max-w-[30rem] xl:py-0 2xl:max-w-[34rem]">
          <h1
            className={cn(
              'text-[2.5rem] leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl xl:text-[clamp(2.6rem,3.6vw,4.2rem)]',
              enter(0).className,
            )}
            style={enter(0).style}
          >
            Make every gift
            <br />
            unforgettable.
          </h1>
          <span
            aria-hidden
            className={cn(
              'mt-5 block h-[3px] w-12 origin-left rounded-full bg-brand',
              intro && 'ph-hero-underline',
            )}
          />
          <p
            className={cn(
              'mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg',
              enter(250).className,
            )}
            style={enter(250).style}
          >
            Corporate gifts, branded merchandise and packaging, made for your business.
          </p>
          <Link
            to="/quote?service=corporate-gifts"
            style={enter(400).style}
            className={buttonVariants({
              size: 'lg',
              className: cn(
                'ph-arrow-btn mt-7 w-full rounded-lg bg-brand px-6 font-semibold text-navy transition-colors duration-300 hover:bg-brand-hover sm:w-auto',
                enter(400).className,
              ),
            })}
          >
            Request a gift quote <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
