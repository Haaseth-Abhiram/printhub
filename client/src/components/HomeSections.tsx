import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Gift,
  MapPin,
  Palette,
  Phone,
  Printer,
  Shirt,
  Signpost,
  FileText,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'
import { CountUp } from '@/components/fx'
import { buttonVariants } from '@/components/ui/button-variants'
import { business } from '@/content/business'
import { images, imageUrl } from '@/content/images'

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=800&h=600`

const pillars = [
  {
    icon: Gift,
    title: 'Corporate Gift Branding',
    text: 'Your logo on gifts people keep: T-shirts, mugs, bottles, pens and diaries.',
    to: '/gifts',
    image: U('1760602672748-6a570286ce73'),
  },
  {
    icon: Printer,
    title: 'Digital & Offset Printing',
    text: 'Brochures, flyers and catalogues with sharp colour and clean finishing.',
    to: '/services/digital-printing',
    image: U('1758183961426-88d64eb5f787'),
  },
  {
    icon: Signpost,
    title: 'Signage & Large Format',
    text: 'Banners, shop signs and vehicle branding that make you impossible to miss.',
    to: '/services/signage',
    image: U('1693031630369-bd429a57f115'),
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    text: 'Logos, brand collaterals and artwork from our in-house designers.',
    to: '/services/graphic-design',
    image: U('1581079289196-67865ea83118'),
  },
  {
    icon: Shirt,
    title: 'Apparel Printing',
    text: 'Screen print, heat transfer and embroidery on T-shirts, polos and uniforms.',
    to: '/services/fabric-printing',
    image: U('1456456496250-d5e7c0a9b44d'),
  },
  {
    icon: FileText,
    title: 'Business Stationery',
    text: 'Business cards, letterheads, folders and notebooks that look the part.',
    to: '/services/offset-printing',
    image: U('1628891439478-c613e85af7d6'),
  },
]

/** Our services: clean corporate cards, photo on top, content below. */
export function ServicesShowcase() {
  return (
    <section className="relative bg-white py-16 md:py-20">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent"
      />
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
            Our services
          </p>
          <h2 className="text-3xl leading-tight font-bold md:text-[2.8rem]">
            Printing & branding services for your business
          </h2>
          <span aria-hidden className="mx-auto mt-5 block h-[3px] w-16 rounded-full bg-brand" />
          <p className="mt-5 text-muted-foreground">
            Everything from a single business card to branded gifts and shop signage, designed and
            produced by one team in Abu Dhabi.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text, to, image }, i) => (
            <Reveal key={title} delay={(i % 3) * 110} className="h-full">
              <Link
                to={to}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:border-brand hover:shadow-[0_28px_60px_-24px_rgba(20,20,63,0.45)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition duration-[900ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 font-display text-xs font-bold tracking-widest text-ink">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="relative flex flex-1 flex-col px-7 pt-10 pb-7">
                  <span className="absolute -top-7 left-7 flex size-14 items-center justify-center rounded-xl bg-brand text-ink shadow-lg ring-4 ring-white transition duration-500 group-hover:-translate-y-1 group-hover:bg-ink group-hover:text-brand">
                    <Icon className="size-7" />
                  </span>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-deep">
                    <span className="link-slide">Learn more</span>
                    <ArrowRight className="size-4 transition duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            to="/services"
            className={buttonVariants({
              variant: 'dark',
              size: 'lg',
              className: 'rounded-full px-10',
            })}
          >
            View all services <ArrowRight className="size-4 text-brand" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

const checks = [
  'One team from artwork to finished print',
  'Corporate gifting, printing and signage under one roof',
  'Proofs approved before anything is printed',
  'Friendly local service in Al Danah, Abu Dhabi',
]

/** Who we are: corporate split with image collage, tabbed vision/mission and a stats band. */
export function AboutCorporate({
  vision,
  mission,
  serviceCount,
}: {
  vision: string
  mission: string
  serviceCount: number
}) {
  const [tab, setTab] = useState<'vision' | 'mission'>('vision')
  const stats = [
    { k: <CountUp to={serviceCount} />, v: 'Print & branding services' },
    { k: <>24h</>, v: 'Typical quote turnaround' },
    { k: <>1</>, v: 'Team, design to delivery' },
    { k: <>Al Danah</>, v: 'Walk-in shop, Abu Dhabi' },
  ]
  return (
    <section className="relative bg-white pt-20 md:pt-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <Reveal className="relative mx-auto w-full max-w-xl pr-6 pb-12 lg:mx-0">
          <div aria-hidden className="absolute -top-4 -left-4 size-40 rounded-3xl bg-brand/20" />
          <img
            src={imageUrl(images.aboutStudio.src, 900, 1050)}
            alt={images.aboutStudio.alt}
            loading="lazy"
            className="relative aspect-[6/7] w-[82%] rounded-3xl object-cover shadow-2xl"
          />
          <img
            src={imageUrl(images.whyUs.src, 700, 700)}
            alt={images.whyUs.alt}
            loading="lazy"
            className="absolute right-0 bottom-0 aspect-square w-[50%] rounded-3xl border-[10px] border-white object-cover shadow-2xl"
          />
          <div className="absolute top-8 -right-0 flex items-center gap-3 rounded-2xl bg-ink px-5 py-4 text-paper shadow-2xl">
            <BadgeCheck className="size-9 text-brand" />
            <span className="text-sm leading-tight font-semibold">
              Trusted print &<br />
              branding partner
            </span>
          </div>
        </Reveal>

        <Reveal>
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
            Who we are
          </p>
          <h2 className="text-3xl leading-tight font-bold md:text-[2.6rem]">
            Your complete printing & branding partner
          </h2>
          <span aria-hidden className="mt-5 block h-[3px] w-16 rounded-full bg-brand" />
          <p className="mt-6 text-muted-foreground">
            Print Hub is a print shop in Al Danah, Abu Dhabi. We design, print and finish everything
            a business needs to look professional, from a single business card to branded gifts and
            shop signage.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {checks.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm font-medium">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-deep" />
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-8 overflow-hidden rounded-2xl border bg-paper">
            <div role="tablist" className="grid grid-cols-2 border-b bg-white">
              {(['vision', 'mission'] as const).map((t) => (
                <button
                  key={t}
                  role="tab"
                  type="button"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={cn(
                    'relative px-5 py-3.5 text-sm font-semibold tracking-wide uppercase transition',
                    tab === t ? 'text-ink' : 'text-muted-foreground hover:text-ink',
                  )}
                >
                  Our {t}
                  <span
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-[3px] bg-brand transition-transform duration-300',
                      tab === t ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </button>
              ))}
            </div>
            <p key={tab} className="animate-fade-up p-6 text-sm text-ink/85">
              {tab === 'vision' ? vision : mission}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/about" className={buttonVariants({ variant: 'dark', size: 'lg' })}>
              More about us <ArrowRight className="size-4" />
            </Link>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-3 font-semibold text-ink"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-brand text-ink">
                <Phone className="size-5" />
              </span>
              {business.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>

      <div className="container-page mt-16 translate-y-12">
        <dl className="relative z-10 grid grid-cols-2 overflow-hidden rounded-2xl bg-ink text-paper shadow-2xl md:grid-cols-4 md:divide-x md:divide-white/10">
          {stats.map((s) => (
            <div
              key={s.v}
              className="group px-6 py-8 text-center transition duration-300 hover:bg-white/5"
            >
              <dt className="font-display text-3xl font-bold text-brand transition-transform duration-300 group-hover:scale-110 md:text-4xl">
                {s.k}
              </dt>
              <dd className="mt-2 text-xs tracking-widest text-paper/70 uppercase">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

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

/** Why Print Hub: sticky navy intro panel beside four numbered feature cards. */
export function WhyPrintHub() {
  return (
    <section className="bg-paper pt-28 pb-20 md:pb-28">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.4fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-3xl bg-ink p-8 text-paper shadow-2xl md:p-10">
            <div aria-hidden className="dot-grid absolute inset-0 opacity-30" />
            <div
              aria-hidden
              className="absolute -right-16 -bottom-16 size-64 rounded-full bg-brand/30 blur-[80px]"
            />
            <div className="relative">
              <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-brand uppercase">
                Why Print Hub
              </p>
              <h2 className="text-3xl leading-tight font-bold md:text-4xl">
                A print partner you can rely on
              </h2>
              <span aria-hidden className="mt-5 block h-[3px] w-16 rounded-full bg-brand" />
              <p className="mt-6 text-paper/75">
                We focus on consistent quality, fair pricing and a team that picks up the phone.
              </p>
              <Link to="/quote" className={cn(buttonVariants({ size: 'lg' }), 'mt-8')}>
                Request a quote <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 110} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-3xl border bg-white p-8 transition duration-500 hover:-translate-y-2 hover:border-transparent hover:bg-ink hover:shadow-[0_30px_60px_-20px_rgba(20,20,63,0.6)]">
                <span className="absolute -top-2 right-4 font-display text-7xl font-extrabold text-ink/5 transition duration-500 group-hover:text-brand/25">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="relative mb-6 flex size-14 items-center justify-center rounded-2xl bg-brand/15 text-brand-deep transition duration-500 group-hover:rotate-6 group-hover:bg-brand group-hover:text-ink">
                  <Icon className="size-7" />
                </span>
                <h3 className="relative text-xl font-bold transition group-hover:text-paper">
                  {title}
                </h3>
                <p className="relative mt-3 text-sm text-muted-foreground transition group-hover:text-paper/75">
                  {text}
                </p>
                <span className="mt-6 block h-0.5 w-10 bg-brand transition-all duration-500 group-hover:w-24" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
