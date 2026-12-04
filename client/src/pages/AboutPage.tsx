import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Eye,
  Gift,
  Headphones,
  MapPin,
  Palette,
  Phone,
  Printer,
  ShieldCheck,
  Target,
  Timer,
  type LucideIcon,
} from 'lucide-react'
import { QuoteBandCta } from '@/components/cta'
import { Reveal } from '@/components/Reveal'
import { HowItWorks } from '@/components/HomeSections2'
import { buttonVariants } from '@/components/ui/button-variants'
import { mission, vision } from '@/content/about'
import { business } from '@/content/business'
import { cn } from '@/lib/utils'

const U = (id: string, w = 1000, h = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}&h=${h}`

const stats = [
  ['10+', 'Print & branding services'],
  ['24h', 'Typical quote turnaround'],
  ['1', 'Team, design to delivery'],
  ['7 days', 'Open every day, 9am to 10pm'],
]

const offer: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Palette,
    title: 'Design',
    text: 'Logos, brand collaterals and artwork prepared by our in-house designers, with a proof for your approval.',
  },
  {
    icon: Printer,
    title: 'Print',
    text: 'Digital, offset and large format printing for stationery, brochures, banners and signage.',
  },
  {
    icon: Gift,
    title: 'Brand',
    text: 'Your logo on gifts, apparel, drinkware and vehicles, using the right technique for each item.',
  },
]

const values: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Palette,
    title: 'Craft',
    text: 'We care about the details: colour, paper, cut and finish. Every job is checked before it leaves the shop.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest pricing',
    text: 'Clear quotes with no surprises, and advice on the most cost-effective way to print what you need.',
  },
  {
    icon: Timer,
    title: 'Reliability',
    text: 'We agree a date and we keep it. When you are launching, opening or exhibiting, timing matters.',
  },
  {
    icon: Headphones,
    title: 'Personal service',
    text: 'You deal with the people doing the work. Call, message or walk in and we will talk it through.',
  },
]

const points = [
  'Designers and print team working side by side',
  'Digital, offset and large format printing',
  'Corporate gifts, apparel and signage with your logo',
  'Proofs approved by you before anything is printed',
]

const gallery = [
  { src: U('1758183961426-88d64eb5f787', 800, 900), label: 'Offset printing' },
  { src: U('1581079289196-67865ea83118', 800, 900), label: 'Colour matching' },
  { src: U('1693031630369-bd429a57f115', 800, 900), label: 'Large format' },
  { src: U('1456456496250-d5e7c0a9b44d', 800, 900), label: 'Screen printing' },
]

function Heading({
  eyebrow,
  children,
  center,
}: {
  eyebrow: string
  children: React.ReactNode
  center?: boolean
}) {
  return (
    <div className={cn('max-w-2xl', center && 'mx-auto text-center')}>
      <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
        {eyebrow}
      </p>
      <h2 className="text-3xl leading-tight font-bold md:text-4xl">{children}</h2>
      <span
        aria-hidden
        className={cn('mt-5 block h-[3px] w-14 rounded-full bg-brand', center && 'mx-auto')}
      />
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#0a0a28] text-paper">
        <img
          src={U('1758183961426-88d64eb5f787', 1920, 900)}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full animate-hero-zoom object-cover opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a0a28] via-[#0a0a28]/80 to-[#0a0a28]/20" />
        <div className="container-page pt-16 pb-36 md:pt-24 md:pb-44">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex animate-fade-up items-center gap-1.5 text-sm text-paper/70"
          >
            <Link to="/" className="hover:text-brand">
              Home
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-brand">About us</span>
          </nav>
          <h1 className="max-w-3xl animate-fade-up text-4xl leading-[1.1] font-extrabold [animation-delay:100ms] md:text-6xl">
            Your one-stop print shop in <span className="text-brand">Abu Dhabi</span>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg text-paper/80 [animation-delay:200ms]">
            {business.legalName} helps businesses and individuals look their best on paper, fabric,
            acrylic, wood and vehicles.
          </p>
          <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:300ms]">
            <Link
              to="/quote"
              className={buttonVariants({ size: 'lg', className: 'rounded-full px-8' })}
            >
              Request a quote <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/contact"
              className={buttonVariants({
                variant: 'outline',
                size: 'lg',
                className: 'rounded-full px-8 text-paper hover:bg-white/10',
              })}
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* Stats overlapping the hero */}
      <section className="relative z-10 -mt-20 md:-mt-24">
        <div className="container-page">
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 md:grid-cols-4 md:divide-x">
            {stats.map(([k, v]) => (
              <div key={v} className="group px-6 py-8 text-center transition hover:bg-paper">
                <dt className="font-display text-3xl font-bold text-ink transition group-hover:scale-110 md:text-4xl">
                  {k}
                </dt>
                <dd className="mt-1.5 text-sm text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Heading eyebrow="Who we are">Designers and printers working side by side</Heading>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Print Hub brings design, printing and branding together under one roof. Our
                designers and print team work side by side, so your artwork is ready for press the
                first time and your finished prints match what you approved.
              </p>
              <p>
                We serve shops, restaurants, offices, schools, event organisers and individuals,
                with everything from instant document printing to signage, displays and complete
                vehicle branding.
              </p>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm font-medium">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-deep" />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href={business.phoneHref}
              className="mt-8 inline-flex items-center gap-3 font-semibold"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-brand text-ink">
                <Phone className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-medium tracking-widest text-muted-foreground uppercase">
                  Call us
                </span>
                {business.phoneDisplay}
              </span>
            </a>
          </Reveal>
          <Reveal className="grid grid-cols-2 gap-4">
            <img
              src={U('1581508512961-0e3b9524db40', 700, 900)}
              alt="Printing press in a bright workshop"
              loading="lazy"
              className="h-full min-h-72 w-full rounded-2xl object-cover shadow-xl"
            />
            <div className="grid gap-4">
              <img
                src={U('1561070791-2526d30994b5', 700, 500)}
                alt="Colour swatches and printed samples"
                loading="lazy"
                className="h-full w-full rounded-2xl object-cover shadow-xl"
              />
              <div className="flex flex-col justify-center rounded-2xl bg-ink p-6 text-paper shadow-xl">
                <MapPin className="size-6 text-brand" />
                <p className="mt-3 text-sm leading-snug">
                  {business.addressLines[0]}
                  <span className="mt-1 block text-paper/60">{business.hours}</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we offer */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <Heading center eyebrow="What we do">
              From the first idea to the finished product
            </Heading>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {offer.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 120} className="h-full">
                <div className="group relative h-full rounded-2xl border bg-white p-8 transition duration-500 hover:-translate-y-2 hover:border-brand hover:shadow-xl">
                  <span className="absolute top-5 right-6 font-display text-5xl font-extrabold text-ink/5 transition group-hover:text-brand/30">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mb-6 flex size-14 items-center justify-center rounded-xl bg-ink text-brand transition duration-500 group-hover:bg-brand group-hover:text-ink">
                    <Icon className="size-7" />
                  </span>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {[
            { icon: Eye, label: 'Our vision', text: vision },
            { icon: Target, label: 'Our mission', text: mission },
          ].map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={i * 150} className="h-full">
              <article className="relative h-full overflow-hidden rounded-2xl bg-ink p-9 text-paper shadow-xl md:p-12">
                <div aria-hidden className="dot-grid absolute inset-0 opacity-25" />
                <div
                  aria-hidden
                  className="absolute -right-12 -bottom-12 size-56 rounded-full bg-brand/25 blur-[70px]"
                />
                <div className="relative">
                  <span className="flex size-14 items-center justify-center rounded-xl bg-brand text-ink">
                    <Icon className="size-7" />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold text-brand">{label}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-paper/85">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <Heading center eyebrow="What we stand for">
              How we work
            </Heading>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 100} className="h-full">
                <div className="h-full rounded-2xl border-t-4 border-brand bg-white p-7 shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-xl">
                  <Icon className="size-9 text-brand-deep" />
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <Heading center eyebrow="Inside the shop">
              Craft you can see
            </Heading>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {gallery.map((g, i) => (
              <Reveal key={g.label} delay={i * 90}>
                <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src={g.src}
                    alt={g.label}
                    loading="lazy"
                    className="size-full object-cover transition duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a28]/85 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-4 left-4 text-lg font-bold text-paper">
                    {g.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />
      <QuoteBandCta />
    </>
  )
}
