import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { imageUrl, type SiteImage } from '@/content/images'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'
import { BrandStrip } from '@/components/fx'

/** Full-bleed background photo with a dark gradient so light text stays readable. */
export function HeroBackdrop({ image }: { image: SiteImage }) {
  return (
    <div aria-hidden className="absolute inset-0">
      <img
        src={imageUrl(image.src, 1920)}
        srcSet={`${imageUrl(image.src, 960)} 960w, ${imageUrl(image.src, 1920)} 1920w`}
        sizes="100vw"
        alt=""
        className="size-full animate-hero-zoom object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1327] via-[#0b1327]/80 to-[#0b1327]/30" />
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  image,
  children,
}: {
  eyebrow: string
  title: string
  image?: SiteImage
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      {image ? <HeroBackdrop image={image} /> : <BrandGlow />}
      <div aria-hidden className="dot-grid absolute inset-0" />
      <div className="container-page relative pt-14 pb-28 md:pt-20 md:pb-36">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex animate-fade-up items-center gap-1.5 text-sm text-paper/70"
        >
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="size-4" />
          <span className="text-brand">{eyebrow}</span>
        </nav>
        <h1 className="max-w-3xl animate-fade-up text-4xl leading-[1.1] font-extrabold [animation-delay:120ms] md:text-5xl">
          {title}
        </h1>
        {children && (
          <div className="mt-5 max-w-2xl animate-fade-up text-lg text-paper/80 [animation-delay:240ms]">
            {children}
          </div>
        )}
      </div>
      <BrandStrip />
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  center,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
  center?: boolean
}) {
  return (
    <Reveal className={cn('mb-12 max-w-2xl', center && 'mx-auto text-center')}>
      <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
        {eyebrow}
      </p>
      <h2 className="text-3xl leading-tight font-bold md:text-[2.6rem]">{title}</h2>
      <span aria-hidden className={cn('rule-draw mt-5', center && 'mx-auto')} />
      {children && <p className="mt-4 text-muted-foreground">{children}</p>}
    </Reveal>
  )
}

/** Soft glow of the brand orange behind dark sections. */
export function BrandGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -top-40 -right-24 size-[32rem] rounded-full bg-brand opacity-25 blur-[140px]" />
      <div className="absolute -bottom-48 -left-32 size-[28rem] rounded-full bg-brand opacity-10 blur-[140px]" />
    </div>
  )
}
