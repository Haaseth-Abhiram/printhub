import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  FileUp,
  MapPin,
  MessageSquareQuote,
  PackageCheck,
  Phone,
  Printer,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'
import { buttonVariants } from '@/components/ui/button-variants'
import { business } from '@/content/business'

const U = (id: string, w = 900, h = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}&h=${h}`

function Heading({
  eyebrow,
  children,
  sub,
  dark,
  center,
}: {
  eyebrow: string
  children: React.ReactNode
  sub?: string
  dark?: boolean
  center?: boolean
}) {
  return (
    <Reveal className={cn('max-w-2xl', center && 'mx-auto text-center')}>
      <p
        className={cn(
          'mb-3 text-xs font-semibold tracking-[0.25em] uppercase',
          dark ? 'text-brand' : 'text-brand-deep',
        )}
      >
        {eyebrow}
      </p>
      <h2 className="text-3xl leading-tight font-bold md:text-[2.6rem]">{children}</h2>
      <span
        aria-hidden
        className={cn('mt-5 block h-[3px] w-16 rounded-full bg-brand', center && 'mx-auto')}
      />
      {sub && <p className={cn('mt-5', dark ? 'text-paper/70' : 'text-muted-foreground')}>{sub}</p>}
    </Reveal>
  )
}

/* ───────────── Who we are (A12a) ───────────── */

const aboutPoints = [
  'One team from artwork to finished print',
  'Proofs approved by you before printing',
  'Corporate gifts, apparel and signage',
  'Friendly local service in Al Danah',
]

export function AboutSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <img
                src={U('1581508512961-0e3b9524db40', 1000, 800)}
                alt="Printing press in a bright workshop"
                loading="lazy"
                className="aspect-[5/4] w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 text-brand-deep" />
              {business.legalName}, {business.addressLines[0]}
            </p>
          </Reveal>

          <Reveal>
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
              About Print Hub
            </p>
            <h2 className="text-3xl leading-tight font-bold md:text-4xl">
              A complete printing and branding partner for Abu Dhabi businesses
            </h2>
            <span aria-hidden className="mt-5 block h-[3px] w-14 rounded-full bg-brand" />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Print Hub is a print shop in Al Danah, Abu Dhabi. We design, print and finish
              everything a business needs to look professional, from a single business card to
              branded gifts and shop signage.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {aboutPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm font-medium">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-deep" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className={buttonVariants({
                  variant: 'dark',
                  size: 'lg',
                  className: 'rounded-md px-8',
                })}
              >
                More about us <ArrowRight className="size-4 text-brand" />
              </Link>
              <a
                href={business.phoneHref}
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'rounded-md px-6 text-ink',
                })}
              >
                <Phone className="size-4" /> {business.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────────── How it works ───────────── */

const steps = [
  {
    icon: MessageSquareQuote,
    title: 'Tell us what you need',
    text: 'Request a quote online, call us, or visit the shop.',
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

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-paper py-16 md:py-20">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-40" />
      <div className="container-page relative">
        <Heading
          center
          eyebrow="How it works"
          sub="Four simple steps from your first message to the finished print."
        >
          From idea to finished print
        </Heading>
        <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
          <div
            aria-hidden
            className="absolute top-10 right-[12%] left-[12%] hidden h-0.5 bg-[repeating-linear-gradient(90deg,#c9a24a_0_10px,transparent_10px_20px)] md:block"
          />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 140} className="group relative text-center">
              <div className="relative mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-ink text-brand shadow-xl ring-8 ring-paper transition duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                <span className="absolute inset-0 animate-ping rounded-full bg-brand/20 [animation-duration:3s]" />
                <Icon className="relative size-8" />
                <span className="absolute -top-1 -right-1 flex size-8 items-center justify-center rounded-full bg-brand font-display text-sm font-bold text-ink ring-4 ring-paper transition group-hover:bg-ink group-hover:text-brand">
                  {i + 1}
                </span>
              </div>
              <div className="rounded-3xl border bg-white p-6 shadow-md transition duration-500 group-hover:-translate-y-2 group-hover:border-brand group-hover:shadow-xl">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-14 text-center">
          <Link
            to="/quote"
            className={buttonVariants({
              variant: 'dark',
              size: 'lg',
              className: 'rounded-full px-10',
            })}
          >
            Start your quote <ArrowRight className="size-4 text-brand" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
