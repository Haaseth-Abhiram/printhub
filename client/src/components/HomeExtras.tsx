import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  PenTool,
  Store,
  Truck,
  Zap,
  Calendar,
  ChevronDown,
  GraduationCap,
  HardHat,
  Hotel,
  Landmark,
  ShoppingBag,
  Stethoscope,
  Utensils,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/sections'
import { business } from '@/content/business'
import { images, imageUrl } from '@/content/images'
import { buttonVariants } from '@/components/ui/button-variants'

const industries = [
  { icon: Hotel, name: 'Hospitality', text: 'Menus, key cards, amenity packs and signage.' },
  {
    icon: Utensils,
    name: 'Restaurants & cafés',
    text: 'Menu cards, cups, bags and table branding.',
  },
  { icon: Building2, name: 'Real estate', text: 'Brochures, boards, folders and corporate gifts.' },
  { icon: Stethoscope, name: 'Healthcare', text: 'Stationery, forms, leaflets and wayfinding.' },
  {
    icon: GraduationCap,
    name: 'Education',
    text: 'Prospectuses, notebooks, uniforms and event kits.',
  },
  { icon: ShoppingBag, name: 'Retail', text: 'Shopping bags, labels and displays.' },
  {
    icon: Landmark,
    name: 'Corporate & government',
    text: 'Stationery, gifting and branded giveaways.',
  },
  {
    icon: HardHat,
    name: 'Construction',
    text: 'Site signage, safety boards and vehicle branding.',
  },
  { icon: Calendar, name: 'Events', text: 'Banners, badges, backdrops and branded merchandise.' },
]

export function IndustriesSection({ overlap = false }: { overlap?: boolean }) {
  return (
    <section
      className={cn(
        'relative overflow-hidden bg-ink pb-20 text-paper md:pb-28',
        overlap ? 'pt-28 md:pt-40' : 'pt-20 md:pt-28',
      )}
    >
      <div aria-hidden className="dot-grid absolute inset-0 opacity-30" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 size-[26rem] rounded-full bg-brand/15 blur-[130px]"
      />
      <div className="container-page relative">
        <div className="[&_h2]:text-paper [&_p]:text-paper/70 [&_p:first-child]:!text-brand">
          <SectionHeading
            eyebrow="Industries we serve"
            title="Print and branding for every sector"
            center
          >
            From a single café to a multi-site company, we tailor print and gifting to how your
            industry works.
          </SectionHeading>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ icon: Icon, name, text }, i) => (
            <Reveal as="li" key={name} delay={(i % 3) * 100} className="h-full">
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:bg-white/10 hover:shadow-[0_20px_50px_-15px_rgba(201,162,74,0.5)]">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand transition duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <p className="mt-1 text-sm text-paper/70">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

const faqs = [
  {
    q: 'What can you print and brand?',
    a: 'Business stationery, brochures, flyers and cards, signage and banners, and branded merchandise such as T-shirts, mugs, bottles, pens, diaries and electronic gadgets.',
  },
  {
    q: 'How do I get a quote?',
    a: `Use the quote form, call us on ${business.phoneDisplay}, or walk into the shop. Tell us what you need and the quantity, and we will come back with a price, typically within a day.`,
  },
  {
    q: 'Can you design my artwork?',
    a: 'Yes. Our in-house designers can create or tidy up your artwork and send you a proof to approve before anything is printed.',
  },
  {
    q: 'Do you handle bulk and corporate gifting orders?',
    a: 'Yes. We brand gifts in volume with your logo using techniques such as screen printing, sublimation, heat transfer, UV and laser engraving.',
  },
  {
    q: 'Can I collect my order, or do you deliver?',
    a: 'Both. You can pick up from our Al Danah shop in Abu Dhabi, or we can arrange delivery for larger orders.',
  },
]

export function FaqSection() {
  const [open, setOpen] = useState(0)
  return (
    <section className="container-page py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading eyebrow="FAQ" title="Questions we get asked often">
          Can't find your answer? Call or message us and we'll help right away.
        </SectionHeading>
        <ul className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={f.q} delay={i * 70}>
                <div
                  className={cn(
                    'rounded-2xl border bg-white transition duration-300',
                    isOpen ? 'border-brand shadow-lg' : 'hover:border-brand/60 hover:shadow-md',
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
                  >
                    {f.q}
                    <ChevronDown
                      className={cn(
                        'size-5 shrink-0 text-brand-deep transition-transform duration-300',
                        isOpen && 'rotate-180',
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      'grid transition-[grid-template-rows] duration-300',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <p className="overflow-hidden px-5 text-sm text-muted-foreground">
                      <span className="block pb-5">{f.a}</span>
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

const perks = [
  { icon: Zap, title: 'Quote in 24 hours', text: 'Send details, get a price fast' },
  { icon: PenTool, title: 'Free design help', text: 'In-house artwork & proofs' },
  { icon: Store, title: 'Walk-in shop', text: 'Al Danah, Abu Dhabi' },
  { icon: Truck, title: 'Pickup or delivery', text: 'Across the UAE for bulk jobs' },
]

/** Corporate trust bar that overlaps the bottom edge of the hero. */
export function PerkBar() {
  return (
    <section className="relative z-20 mt-6 pb-12 md:-mt-14">
      <ul className="container-page grid gap-px overflow-hidden rounded-2xl bg-border shadow-2xl ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-4">
        {perks.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="group flex items-center gap-4 bg-white p-5 transition duration-300 hover:bg-ink hover:text-paper md:p-6"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand-deep transition duration-300 group-hover:bg-brand group-hover:text-ink">
              <Icon className="size-6" />
            </span>
            <span>
              <span className="block font-display font-semibold">{title}</span>
              <span className="block text-sm text-muted-foreground transition group-hover:text-paper/70">
                {text}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

const checks = [
  'One team from artwork to finished print',
  'Corporate gifting, printing and signage under one roof',
  'Proofs approved before anything is printed',
  'Friendly local service in Al Danah, Abu Dhabi',
]

/** Who we are: image collage, checklist, vision and mission. */
export function AboutSplit({ vision, mission }: { vision: string; mission: string }) {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 size-[26rem] rounded-full bg-brand/10 blur-[110px]"
      />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-xl pb-10 pl-6 lg:mx-0">
          <div
            aria-hidden
            className="absolute top-6 left-0 h-[85%] w-[80%] rounded-3xl border-2 border-brand"
          />
          <img
            src={imageUrl(images.aboutStudio.src, 900, 1000)}
            alt={images.aboutStudio.alt}
            loading="lazy"
            className="relative aspect-[4/5] w-[80%] rounded-3xl object-cover shadow-2xl transition duration-700 hover:scale-[1.02]"
          />
          <img
            src={imageUrl(images.whyUs.src, 700, 700)}
            alt={images.whyUs.alt}
            loading="lazy"
            className="absolute right-0 bottom-0 aspect-square w-[52%] rounded-3xl border-8 border-white object-cover shadow-2xl transition duration-700 hover:scale-105"
          />
          <div className="absolute top-0 right-2 rounded-2xl bg-ink px-6 py-4 text-center text-paper shadow-xl">
            <p className="font-display text-3xl font-bold text-brand">10+</p>
            <p className="text-xs tracking-widest uppercase">services</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow="Who we are" title="Your complete printing & branding partner">
            Print Hub is a print shop in Al Danah, Abu Dhabi. We design, print and finish everything
            a business needs to look professional, from a single business card to branded gifts and
            shop signage.
          </SectionHeading>
          <ul className="-mt-6 mb-8 grid gap-3 sm:grid-cols-2">
            {checks.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm font-medium">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-deep" />
                {c}
              </li>
            ))}
          </ul>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Our vision', text: vision },
              { label: 'Our mission', text: mission },
            ].map((x) => (
              <div
                key={x.label}
                className="glow-ring rounded-2xl border bg-paper p-5 hover:-translate-y-1"
              >
                <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
                  {x.label}
                </p>
                <p className="line-clamp-5 text-sm text-ink/80">{x.text}</p>
              </div>
            ))}
          </div>
          <Link to="/about" className={cn(buttonVariants({ variant: 'dark', size: 'lg' }), 'mt-8')}>
            More about us <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
