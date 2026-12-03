import type { ReactNode } from 'react'
import { imageUrl, type SiteImage } from '@/content/images'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'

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
      <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/25" />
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
      <div className="container-page relative py-20 md:py-28">
        <p className="mb-4 animate-fade-up text-xs font-semibold tracking-[0.25em] text-brand uppercase">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl animate-fade-up text-4xl leading-tight font-semibold [animation-delay:120ms] md:text-5xl">
          {title}
        </h1>
        {children && (
          <div className="mt-5 max-w-2xl animate-fade-up text-paper/75 [animation-delay:240ms]">
            {children}
          </div>
        )}
      </div>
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
      <h2 className="text-3xl leading-tight font-semibold md:text-4xl">{title}</h2>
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
