import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  Clock,
  FileUp,
  MapPin,
  MessageSquareQuote,
  Palette,
  PackageCheck,
  Phone,
  Printer,
} from 'lucide-react'
import { HeroBackdrop, SectionHeading } from '@/components/sections'
import { QuoteBandCta } from '@/components/cta'
import { Reveal } from '@/components/Reveal'
import { ServiceCard, ServiceGridSkeleton } from '@/components/ServiceCard'
import { buttonVariants } from '@/components/ui/button-variants'
import { mission, vision } from '@/content/about'
import { business } from '@/content/business'
import { images, imageUrl } from '@/content/images'
import { useServices } from '@/hooks/use-services'

const reasons = [
  {
    icon: Palette,
    title: 'Design to delivery',
    text: 'In-house designers prepare and check your artwork, so there is one team from idea to finished print.',
  },
  {
    icon: Clock,
    title: 'Fast turnaround',
    text: 'Instant printing while you wait, and quick delivery on larger runs when you are up against a deadline.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality you can see',
    text: 'Sharp colour, quality stock and careful finishing on every job, from one flyer to thousands of cards.',
  },
  {
    icon: MapPin,
    title: 'Local to Abu Dhabi',
    text: 'Walk in to talk through your job, see samples and pick up your order in Al Danah.',
  },
]

const steps = [
  {
    icon: MessageSquareQuote,
    title: 'Tell us what you need',
    text: 'Request a quote online, call, or visit the shop.',
  },
  {
    icon: FileUp,
    title: 'Share your artwork',
    text: 'Upload your files, or let our designers create them.',
  },
  {
    icon: Printer,
    title: 'Approve & we print',
    text: 'You approve a proof; we print and finish it.',
  },
  {
    icon: PackageCheck,
    title: 'Collect or delivery',
    text: 'Pick up in store or have it delivered.',
  },
]

const quickItems = [
  'Business cards',
  'Flyers',
  'Brochures',
  'Roll-up banners',
  'Shop signs',
  'Stickers & labels',
  'T-shirts',
  'Vehicle wraps',
  'Corporate gifts',
  'Invitations',
]

export default function HomePage() {
  const { data: services, isLoading, isError } = useServices()

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-paper">
        <HeroBackdrop image={images.homeHero} />
        <div className="container-page relative grid items-center gap-12 py-24 md:py-36 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="mb-5 animate-fade-up text-xs font-semibold tracking-[0.25em] text-brand uppercase">
              Printing services · Abu Dhabi
            </p>
            <h1 className="animate-fade-up text-4xl leading-[1.1] font-semibold [animation-delay:120ms] md:text-6xl">
              Turning your designs into{' '}
              <span className="underline-brand animate-underline text-brand">high-quality</span>{' '}
              print.
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-lg text-paper/75 [animation-delay:240ms]">
              Design, offset and digital printing, signage, displays, vehicle branding and corporate
              gifts, all under one roof.
            </p>
            <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:360ms]">
              <Link to="/quote" className={buttonVariants({ size: 'lg' })}>
                Get a free quote
              </Link>
              <a
                href={business.phoneHref}
                className={buttonVariants({ variant: 'outline', size: 'lg' })}
              >
                <Phone className="size-4" /> Call {business.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="hidden animate-fade-up rounded-xl border border-white/10 bg-ink/60 p-7 backdrop-blur-md [animation-delay:450ms] lg:block">
            <p className="mb-4 font-display text-lg text-brand">Popular right now</p>
            <ul className="flex flex-wrap gap-2">
              {quickItems.map((item, i) => (
                <li
                  key={item}
                  style={{ animationDelay: `${700 + i * 60}ms` }}
                  className="animate-pop-in cursor-default rounded-full border border-white/15 px-3 py-1.5 text-sm text-paper/85 transition-colors hover:border-brand hover:text-brand"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-4 text-sm text-paper/60">
              {business.hours}
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <SectionHeading eyebrow="What we do" title="Everything you need printed, in one place">
          From a single business card to a full fleet wrap, we handle design, print and
          installation.
        </SectionHeading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading && <ServiceGridSkeleton />}
          {isError && (
            <p className="text-muted-foreground">
              Services could not be loaded. Please call us on {business.phoneDisplay}.
            </p>
          )}
          {services?.slice(0, 6).map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
        <div className="mt-10">
          <Link to="/services" className={buttonVariants({ variant: 'dark' })}>
            See all {services?.length ?? ''} services
          </Link>
        </div>
      </section>

      <section className="border-y bg-white">
        <div className="container-page grid gap-10 py-16 md:grid-cols-[1fr_1fr_auto] md:items-center">
          {[
            { label: 'Our vision', text: vision },
            { label: 'Our mission', text: mission },
          ].map((item, i) => (
            <Reveal key={item.label} delay={i * 150} className="border-l-2 border-brand pl-5">
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
                {item.label}
              </p>
              <p className="text-ink/85">{item.text}</p>
            </Reveal>
          ))}
          <Link to="/about" className={buttonVariants({ variant: 'outline' })}>
            More about us
          </Link>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <img
              src={imageUrl(images.whyUs.src, 900, 1000)}
              alt={images.whyUs.alt}
              loading="lazy"
              className="aspect-[9/10] w-full rounded-xl object-cover shadow-xl"
            />
            <div className="absolute -right-4 -bottom-6 hidden rounded-lg bg-ink px-6 py-5 text-paper shadow-xl sm:block">
              <p className="font-display text-3xl text-brand">{services?.length ?? 10}</p>
              <p className="text-sm text-paper/75">services under one roof</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why Print Hub" title="A print partner you can rely on" />
            <div className="grid gap-8 sm:grid-cols-2">
              {reasons.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 120} className="group">
                  <span className="mb-4 flex size-12 items-center justify-center rounded-full border bg-white text-brand-deep transition duration-300 group-hover:scale-110 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <SectionHeading eyebrow="How it works" title="From idea to finished print in four steps" />
        <ol className="grid gap-6 md:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={i * 120}
              className="group relative rounded-lg border bg-white p-6 hover:border-brand"
            >
              <span className="absolute top-5 right-5 font-display text-3xl text-border transition-colors group-hover:text-brand">
                {i + 1}
              </span>
              <Icon className="mb-4 size-7 text-brand-deep" />
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <QuoteBandCta />
    </>
  )
}
