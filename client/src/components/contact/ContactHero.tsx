import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/** The entrance sequence plays once per page load. */
let introPlayed = false

export function ContactHero() {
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
        src="/images/heroes/hero-contact.webp"
        width={1672}
        height={941}
        alt="Consultation table with a printed swatch book, navy notebook and gold pen, coffee cups and an arched window over the Abu Dhabi skyline"
        fetchPriority="high"
        decoding="async"
        className={cn(
          'ph-hero-img pointer-events-none order-2 aspect-[4/3] w-full object-cover object-[72%_50%] sm:aspect-[16/9] xl:absolute xl:inset-y-0 xl:right-0 xl:-z-10 xl:aspect-[1672/941] xl:h-full xl:w-auto xl:max-w-none',
          intro && 'ph-hero-img-in',
        )}
      />

      <div className="home-wrap flex flex-col xl:h-full xl:justify-center">
        <div className="max-w-xl py-10 sm:py-12 xl:max-w-[30rem] xl:py-0 2xl:max-w-[34rem]">
          <nav
            aria-label="Breadcrumb"
            className={cn('flex items-center gap-1 text-sm text-muted-foreground', enter(0).className)}
            style={enter(0).style}
          >
            <Link to="/" className="hover:text-navy">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span aria-current="page" className="font-medium text-navy">
              Contact us
            </span>
          </nav>
          <h1
            className={cn(
              'mt-5 text-[2.5rem] leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl xl:text-[clamp(2.6rem,3.6vw,4.2rem)]',
              enter(60).className,
            )}
            style={enter(60).style}
          >
            Let&rsquo;s bring your ideas to{' '}
            <span className="relative inline-block whitespace-nowrap">
              life.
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
              'mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg',
              enter(250).className,
            )}
            style={enter(250).style}
          >
            Questions, a custom quote or a project to discuss? Call, visit or send us a message.
          </p>
        </div>
      </div>
    </section>
  )
}
