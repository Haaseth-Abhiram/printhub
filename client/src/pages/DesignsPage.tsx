import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  FileText,
  Gift,
  Palette,
  Phone,
  Printer,
  Shirt,
  Signpost,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { business } from '@/content/business'

const U = (id: string, w = 900, h = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}&h=${h}`

type Item = { t: string; d: string; icon: LucideIcon; id: string }
const items: Item[] = [
  {
    t: 'Corporate Gift Branding',
    d: 'Your logo on gifts people keep: T-shirts, mugs, bottles, pens and diaries.',
    icon: Gift,
    id: '1760602672748-6a570286ce73',
  },
  {
    t: 'Digital & Offset Printing',
    d: 'Brochures, flyers and catalogues with sharp colour and clean finishing.',
    icon: Printer,
    id: '1758183961426-88d64eb5f787',
  },
  {
    t: 'Large Format & Signage',
    d: 'Banners, shop signs and vehicle branding that make you impossible to miss.',
    icon: Signpost,
    id: '1693031630369-bd429a57f115',
  },
  {
    t: 'Graphic Design',
    d: 'Logos, brand collaterals and artwork from our in-house designers.',
    icon: Palette,
    id: '1581079289196-67865ea83118',
  },
  {
    t: 'Apparel Printing',
    d: 'Screen print, heat transfer and embroidery on T-shirts, polos and uniforms.',
    icon: Shirt,
    id: '1456456496250-d5e7c0a9b44d',
  },
  {
    t: 'Business Stationery',
    d: 'Business cards, letterheads, folders and notebooks that look the part.',
    icon: FileText,
    id: '1628891439478-c613e85af7d6',
  },
]
const pic = (i: number, w = 900, h = 900) => U(items[i]!.id, w, h)

const Head = ({
  dark,
  children,
  sub,
  center,
}: {
  dark?: boolean
  children: ReactNode
  sub?: string
  center?: boolean
}) => (
  <div className={cn('max-w-2xl', center && 'mx-auto text-center')}>
    <p
      className={cn(
        'mb-3 text-xs font-semibold tracking-[0.25em] uppercase',
        dark ? 'text-brand' : 'text-brand-deep',
      )}
    >
      Our services
    </p>
    <h2 className="text-3xl leading-tight font-bold md:text-[2.6rem]">{children}</h2>
    <span className={cn('mt-5 block h-[3px] w-16 rounded-full bg-brand', center && 'mx-auto')} />
    {sub && <p className={cn('mt-5', dark ? 'text-paper/70' : 'text-muted-foreground')}>{sub}</p>}
  </div>
)
const SUB =
  'Design, print and branding handled by one team, from the first idea to the finished product.'
const Num = ({ i, className }: { i: number; className?: string }) => (
  <span className={cn('font-display font-extrabold', className)}>
    {String(i + 1).padStart(2, '0')}
  </span>
)

/* ───────────── SERVICES ───────────── */

/** S1: cinematic, left tabs with progress, big crossfading photo. */
function S1() {
  const [on, setOn] = useState(0)
  useEffect(() => {
    const t = window.setTimeout(() => setOn((n) => (n + 1) % items.length), 4500)
    return () => window.clearTimeout(t)
  }, [on])
  return (
    <section className="relative overflow-hidden bg-[#0b1327] text-paper">
      <div className="grid lg:grid-cols-[0.9fr_1.4fr]">
        <div className="px-6 py-20 lg:py-24 lg:pr-12 lg:pl-[max(1.25rem,calc((100vw-76rem)/2))]">
          <Head dark>What we do for your brand</Head>
          <ul className="mt-10 space-y-1">
            {items.map((x, i) => (
              <li key={x.t}>
                <button
                  onClick={() => setOn(i)}
                  className={cn(
                    'relative flex w-full items-center gap-4 overflow-hidden rounded-xl px-4 py-4 text-left transition',
                    on === i ? 'bg-white/10' : 'hover:bg-white/5',
                  )}
                >
                  <Num i={i} className={cn('text-sm', on === i ? 'text-brand' : 'text-paper/40')} />
                  <span
                    className={cn(
                      'text-lg font-semibold',
                      on === i ? 'text-paper' : 'text-paper/60',
                    )}
                  >
                    {x.t}
                  </span>
                  {on === i && (
                    <span
                      key={on}
                      className="absolute bottom-0 left-0 h-0.5 w-full origin-left animate-[bar-fill_4.5s_linear_forwards] bg-brand"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[26rem] lg:min-h-[40rem]">
          {items.map((x, i) => (
            <img
              key={x.t}
              src={pic(i, 1400, 1000)}
              alt=""
              className={cn(
                'absolute inset-0 size-full object-cover transition-opacity duration-1000',
                on === i ? 'opacity-100' : 'opacity-0',
              )}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1327] via-transparent to-transparent lg:from-[#0b1327]/80" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1327]/90 to-transparent p-8 lg:p-12">
            <p key={on} className="animate-fade-up max-w-md text-lg">
              {items[on]!.d}
            </p>
            <a href="#" className="mt-4 inline-flex items-center gap-2 font-semibold text-brand">
              Explore {items[on]!.t} <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** S2: bento grid with gold accents. */
function S2() {
  const span = ['md:col-span-2 md:row-span-2', '', '', 'md:col-span-2', '', '']
  return (
    <section className="bg-white py-24">
      <div className="container-page">
        <Head sub={SUB}>Services built around your business</Head>
        <div className="mt-12 grid auto-rows-[14rem] gap-4 md:grid-cols-4">
          {items.map((x, i) => (
            <a
              key={x.t}
              href="#"
              className={cn(
                'group relative overflow-hidden rounded-[2rem] border-2 border-transparent transition hover:border-brand',
                span[i],
              )}
            >
              <img
                src={pic(i, 1000, 800)}
                alt=""
                className="absolute inset-0 size-full object-cover transition duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1327]/95 via-[#0b1327]/25 to-transparent" />
              <span className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:opacity-100">
                <ArrowUpRight className="size-5" />
              </span>
              <div className="absolute bottom-0 p-6 text-paper">
                <span className="mb-3 flex size-11 items-center justify-center rounded-xl bg-brand text-ink">
                  <x.icon className="size-5" />
                </span>
                <h3 className="text-xl font-bold">{x.t}</h3>
                {i === 0 && <p className="mt-2 max-w-sm text-sm text-paper/80">{x.d}</p>}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/** S3: hover-expand panels. */
function S3() {
  const [on, setOn] = useState(0)
  return (
    <section className="bg-ink py-24 text-paper">
      <div className="container-page">
        <Head dark sub={SUB}>
          Explore what we do
        </Head>
        <div className="mt-12 flex h-[34rem] flex-col gap-3 md:h-[30rem] md:flex-row">
          {items.map((x, i) => (
            <button
              key={x.t}
              onMouseEnter={() => setOn(i)}
              onClick={() => setOn(i)}
              className={cn(
                'relative min-h-14 overflow-hidden rounded-[2rem] text-left transition-all duration-700',
                on === i ? 'flex-[5]' : 'flex-1',
              )}
            >
              <img
                src={pic(i, 900, 1100)}
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
              <div
                className={cn(
                  'absolute inset-0 transition',
                  on === i
                    ? 'bg-gradient-to-t from-[#0b1327]/90 to-transparent'
                    : 'bg-[#0b1327]/65',
                )}
              />
              <div className="absolute bottom-0 flex w-full items-end gap-4 p-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-ink">
                  <x.icon className="size-6" />
                </span>
                <div
                  className={cn(
                    'transition-all duration-500',
                    on === i ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  <h3 className="text-2xl font-bold">{x.t}</h3>
                  <p className="mt-1 max-w-sm text-sm text-paper/80">{x.d}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/** S4: arch-shaped photos. */
function S4() {
  return (
    <section className="bg-paper py-24">
      <div className="container-page">
        <Head center sub={SUB}>
          Craft you can see and feel
        </Head>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((x, i) => (
            <a key={x.t} href="#" className="group text-center">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-t-[999px] rounded-b-3xl shadow-xl ring-4 ring-white transition duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">
                <img
                  src={pic(i, 700, 880)}
                  alt=""
                  className="size-full object-cover transition duration-1000 group-hover:scale-110"
                />
                <span className="absolute bottom-4 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-brand text-ink shadow-lg">
                  <x.icon className="size-6" />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold">{x.t}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">{x.d}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/** S5: zigzag rows with overlapping card. */
function S5() {
  return (
    <section className="bg-white py-24">
      <div className="container-page">
        <Head sub={SUB}>Our services, up close</Head>
        <div className="mt-14 space-y-16">
          {items.slice(0, 4).map((x, i) => (
            <div key={x.t} className="relative grid items-center gap-6 md:grid-cols-12">
              <img
                src={pic(i, 1200, 800)}
                alt=""
                className={cn(
                  'h-72 w-full rounded-[2rem] object-cover shadow-2xl md:col-span-7 md:h-80',
                  i % 2 ? 'md:col-start-6 md:row-start-1' : 'md:col-start-1 md:row-start-1',
                )}
              />
              <div
                className={cn(
                  'relative z-10 rounded-3xl bg-ink p-8 text-paper shadow-2xl md:col-span-5 md:row-start-1',
                  i % 2 ? 'md:col-start-1 md:-mr-16' : 'md:col-start-8 md:-ml-16',
                )}
              >
                <Num i={i} className="text-4xl text-brand" />
                <h3 className="mt-2 text-2xl font-bold">{x.t}</h3>
                <p className="mt-3 text-paper/75">{x.d}</p>
                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-brand"
                >
                  Learn more <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/** S6: six tall photo columns. */
function S6() {
  return (
    <section className="bg-[#0b1327] py-24 text-paper">
      <div className="container-page">
        <Head dark sub={SUB}>
          Everything under one roof
        </Head>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-6">
          {items.map((x, i) => (
            <a
              key={x.t}
              href="#"
              className="group relative h-72 overflow-hidden rounded-3xl md:h-[26rem]"
            >
              <img
                src={pic(i, 600, 900)}
                alt=""
                className="absolute inset-0 size-full object-cover opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1327] via-transparent to-[#0b1327]/40" />
              <Num i={i} className="absolute top-4 left-4 text-2xl text-brand" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <x.icon className="mb-2 size-6 text-brand" />
                <h3 className="font-bold md:text-sm lg:text-base">{x.t}</h3>
                <span className="mt-2 block h-0.5 w-6 bg-brand transition-all group-hover:w-full" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/** S7: magazine layout. */
function S7() {
  return (
    <section className="bg-paper py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Head>Printing, branding & gifting</Head>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-semibold text-brand-deep"
          >
            View all services <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <a href="#" className="group relative min-h-[28rem] overflow-hidden rounded-[2rem]">
            <img
              src={pic(0, 1200, 1000)}
              alt=""
              className="absolute inset-0 size-full object-cover transition duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1327]/95 via-transparent to-transparent" />
            <div className="absolute bottom-0 p-8 text-paper">
              <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold tracking-widest text-ink uppercase">
                Featured
              </span>
              <h3 className="mt-3 text-3xl font-bold">{items[0]!.t}</h3>
              <p className="mt-2 max-w-md text-paper/80">{items[0]!.d}</p>
            </div>
          </a>
          <div className="grid gap-5">
            {[1, 2].map((i) => (
              <a
                key={i}
                href="#"
                className="group relative min-h-52 overflow-hidden rounded-[2rem]"
              >
                <img
                  src={pic(i, 800, 500)}
                  alt=""
                  className="absolute inset-0 size-full object-cover transition duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1327]/90 to-transparent" />
                <div className="absolute bottom-0 p-6 text-paper">
                  <h3 className="text-xl font-bold">{items[i]!.t}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {items.slice(3).map((x) => (
            <li key={x.t}>
              <a
                href="#"
                className="group flex items-center gap-4 rounded-2xl border bg-white p-4 transition hover:border-brand hover:shadow-lg"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand/15 text-brand-deep">
                  <x.icon className="size-6" />
                </span>
                <span className="font-semibold">{x.t}</span>
                <ArrowUpRight className="ml-auto size-5 text-brand-deep transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** S8: photo cards with slide-up details and gold corner. */
function S8() {
  return (
    <section className="bg-white py-24">
      <div className="container-page">
        <Head center sub={SUB}>
          Print that makes an impression
        </Head>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((x, i) => (
            <a
              key={x.t}
              href="#"
              className="group relative h-[24rem] overflow-hidden rounded-3xl shadow-xl"
            >
              <img
                src={pic(i, 800, 1000)}
                alt=""
                className="absolute inset-0 size-full object-cover transition duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1327]/90 via-transparent to-transparent" />
              <div className="absolute top-0 right-0 size-24 bg-brand [clip-path:polygon(100%_0,0_0,100%_100%)]" />
              <x.icon className="absolute top-3 right-3 size-6 text-ink" />
              <div className="absolute inset-x-0 bottom-0 translate-y-[4.5rem] bg-ink p-6 text-paper transition duration-500 group-hover:translate-y-0">
                <h3 className="text-xl font-bold">{x.t}</h3>
                <p className="mt-2 text-sm text-paper/75">{x.d}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/** S9: big snap carousel with arrows. */
function S9() {
  const [ref, setRef] = useState<HTMLDivElement | null>(null)
  const go = (d: number) => ref?.scrollBy({ left: d * 420, behavior: 'smooth' })
  return (
    <section className="bg-ink py-24 text-paper">
      <div className="container-page flex items-end justify-between">
        <Head dark>Discover our services</Head>
        <div className="flex gap-3">
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="flex size-12 items-center justify-center rounded-full border border-white/30 hover:bg-brand hover:text-ink"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="flex size-12 items-center justify-center rounded-full border border-white/30 hover:bg-brand hover:text-ink"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
      <div
        ref={setRef}
        className="mt-12 flex snap-x gap-6 overflow-x-auto px-[max(1.25rem,calc((100vw-76rem)/2))] pb-4 [scrollbar-width:none]"
      >
        {items.map((x, i) => (
          <a
            key={x.t}
            href="#"
            className="group relative h-[28rem] w-[22rem] shrink-0 snap-start overflow-hidden rounded-[2rem]"
          >
            <img
              src={pic(i, 700, 900)}
              alt=""
              className="absolute inset-0 size-full object-cover transition duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1327] via-[#0b1327]/30 to-transparent" />
            <div className="absolute bottom-0 p-7">
              <Num i={i} className="text-5xl text-white/30" />
              <h3 className="mt-1 text-2xl font-bold">{x.t}</h3>
              <p className="mt-2 text-sm text-paper/75">{x.d}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

/** S10: duotone tiles with big numerals. */
function S10() {
  return (
    <section className="bg-paper py-24">
      <div className="container-page">
        <Head sub={SUB}>Your print partner for everything</Head>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((x, i) => (
            <a
              key={x.t}
              href="#"
              className="group relative h-72 overflow-hidden rounded-3xl bg-ink"
            >
              <img
                src={pic(i, 800, 600)}
                alt=""
                className="absolute inset-0 size-full object-cover opacity-50 mix-blend-luminosity transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:mix-blend-normal"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/20 transition group-hover:from-ink/80" />
              <Num
                i={i}
                className="absolute top-3 right-5 text-7xl text-white/15 transition group-hover:text-brand/60"
              />
              <div className="absolute bottom-0 p-6 text-paper">
                <x.icon className="mb-3 size-8 text-brand" />
                <h3 className="text-xl font-bold">{x.t}</h3>
                <p className="mt-1 text-sm text-paper/70">{x.d}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/** S11: auto-scrolling photo marquee. */
function S11() {
  const row = items.map((x, i) => (
    <a key={x.t} href="#" className="group relative h-80 w-72 shrink-0 overflow-hidden rounded-3xl">
      <img
        src={pic(i, 600, 800)}
        alt=""
        className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1327]/90 to-transparent" />
      <h3 className="absolute bottom-5 left-5 text-lg font-bold text-paper">{x.t}</h3>
    </a>
  ))
  return (
    <section className="overflow-hidden bg-[#0b1327] py-24 text-paper">
      <div className="container-page text-center">
        <Head dark center sub={SUB}>
          A full-service print shop
        </Head>
      </div>
      <div className="group mt-12 flex">
        <div className="flex animate-[marquee_45s_linear_infinite] gap-5 pr-5 group-hover:[animation-play-state:paused]">
          {row}
          {row}
        </div>
      </div>
    </section>
  )
}

/** S12: rows with hover photo reveal. */
function S12() {
  const [on, setOn] = useState(0)
  return (
    <section className="bg-white py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Head sub={SUB}>Hover to explore our services</Head>
          <ul className="mt-8 border-t">
            {items.map((x, i) => (
              <li
                key={x.t}
                onMouseEnter={() => setOn(i)}
                className="flex cursor-pointer items-center gap-5 border-b py-5"
              >
                <Num
                  i={i}
                  className={cn('text-2xl transition', on === i ? 'text-brand' : 'text-ink/20')}
                />
                <h3
                  className={cn(
                    'flex-1 text-xl font-bold transition',
                    on === i ? 'translate-x-2 text-ink' : 'text-ink/60',
                  )}
                >
                  {x.t}
                </h3>
                <ArrowUpRight
                  className={cn('size-6 transition', on === i ? 'text-brand' : 'text-transparent')}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
          {items.map((x, i) => (
            <img
              key={x.t}
              src={pic(i, 900, 1100)}
              alt=""
              className={cn(
                'absolute inset-0 size-full object-cover transition-all duration-700',
                on === i ? 'scale-100 opacity-100' : 'scale-110 opacity-0',
              )}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-6 text-paper">
            <p className="max-w-sm">{items[on]!.d}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const servicesOptions: [string, string, () => ReactNode][] = [
  ['S1', 'Cinematic tabs with big crossfade photo', S1],
  ['S2', 'Bento grid, gold hover border', S2],
  ['S3', 'Hover-expand panels', S3],
  ['S4', 'Arch-shaped photos', S4],
  ['S5', 'Zigzag rows with overlapping card', S5],
  ['S6', 'Six tall photo columns', S6],
  ['S7', 'Magazine layout with featured story', S7],
  ['S8', 'Photo cards, details slide up', S8],
  ['S9', 'Large carousel with arrows', S9],
  ['S10', 'Duotone tiles, colour on hover', S10],
  ['S11', 'Auto-scrolling photo marquee', S11],
  ['S12', 'Hover list with photo reveal', S12],
]

/* ───────────── WHO WE ARE (A12 family) ───────────── */

const PHOTO = {
  swatch: U('1561070791-2526d30994b5'),
  pantone: U('1581079289196-67865ea83118'),
  press: U('1758183961426-88d64eb5f787'),
  vintage: U('1581508512961-0e3b9524db40'),
  pressWide: U('1758183961426-88d64eb5f787', 1800, 1000),
}
const TXT =
  'Print Hub is a print shop in Al Danah, Abu Dhabi. We design, print and finish everything a business needs to look professional, from a single business card to branded gifts and shop signage.'
const pillarsAbout: [LucideIcon, string, string][] = [
  [Palette, 'Design', 'In-house artwork and proofs, approved by you.'],
  [Printer, 'Print', 'Digital, offset and large format under one roof.'],
  [Gift, 'Brand', 'Gifts, apparel and signage with your logo.'],
]
const chips = [
  ['10+', 'Services'],
  ['24h', 'Quote turnaround'],
  ['1', 'Team, design to delivery'],
  ['Al Danah', 'Walk-in shop'],
]

function AboutText({ dark, center }: { dark?: boolean; center?: boolean }) {
  return (
    <div className={cn(center && 'text-center')}>
      <p
        className={cn(
          'mb-3 text-xs font-semibold tracking-[0.25em] uppercase',
          dark ? 'text-brand' : 'text-brand-deep',
        )}
      >
        Who we are
      </p>
      <h2 className="text-3xl leading-tight font-bold md:text-[2.6rem]">
        Your complete <span className="text-brand">printing & branding</span> partner
      </h2>
      <span className={cn('mt-5 block h-[3px] w-16 rounded-full bg-brand', center && 'mx-auto')} />
      <p
        className={cn(
          'mt-6',
          dark ? 'text-paper/75' : 'text-muted-foreground',
          center && 'mx-auto max-w-2xl',
        )}
      >
        {TXT}
      </p>
      <div className={cn('mt-8 grid gap-4 sm:grid-cols-3', center && 'text-left')}>
        {pillarsAbout.map(([Ic, t, d]) => (
          <div
            key={t}
            className={cn(
              'rounded-2xl p-4 transition hover:-translate-y-1',
              dark
                ? 'bg-white/5 ring-1 ring-white/10 hover:bg-white/10'
                : 'bg-white shadow-md ring-1 ring-black/5',
            )}
          >
            <span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-brand text-ink">
              <Ic className="size-5" />
            </span>
            <h3 className="font-bold">{t}</h3>
            <p className={cn('mt-1 text-xs', dark ? 'text-paper/65' : 'text-muted-foreground')}>
              {d}
            </p>
          </div>
        ))}
      </div>
      <ul
        className={cn(
          'mt-6 grid gap-2 text-sm font-medium sm:grid-cols-2',
          center && 'mx-auto max-w-xl text-left',
        )}
      >
        {[
          'Proofs approved before printing',
          'Friendly local service in Al Danah',
          'Corporate gifting and signage',
          'Quick quotes, usually within a day',
        ].map((c) => (
          <li key={c} className="flex gap-2">
            <CheckCircle2 className="size-5 shrink-0 text-brand" />
            {c}
          </li>
        ))}
      </ul>
      <div className={cn('mt-8 flex flex-wrap items-center gap-5', center && 'justify-center')}>
        <Link
          to="/about"
          className={cn(
            'inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold shadow-lg',
            dark ? 'bg-brand text-ink' : 'bg-ink text-paper',
          )}
        >
          More about us <ArrowRight className="size-4" />
        </Link>
        <a href={business.phoneHref} className="inline-flex items-center gap-3 font-semibold">
          <span className="flex size-11 items-center justify-center rounded-full bg-brand text-ink">
            <Phone className="size-5" />
          </span>
          {business.phoneDisplay}
        </a>
      </div>
    </div>
  )
}

const chipPos = ['top-2 -left-4', 'top-10 -right-6', 'bottom-10 -left-8', 'bottom-0 right-0']
/** The circle photo with floating stat chips; `ring` adds orbit rings. */
function Circle({
  src,
  ring,
  dark,
  size = 'size-72 md:size-[26rem]',
}: {
  src: string
  ring?: boolean
  dark?: boolean
  size?: string
}) {
  return (
    <div className={cn('relative mx-auto', size)}>
      {ring && (
        <>
          <div className="absolute -inset-6 animate-[spin_40s_linear_infinite] rounded-full border-2 border-dashed border-brand/60" />
          <div className="absolute -inset-12 rounded-full border border-brand/25" />
        </>
      )}
      <img
        src={src}
        alt=""
        className={cn(
          'size-full rounded-full object-cover shadow-2xl ring-8',
          dark ? 'ring-white/10' : 'ring-white',
        )}
      />
      {chips.map(([k, v], i) => (
        <div
          key={v}
          className={cn(
            'absolute flex animate-[float-soft_6s_ease-in-out_infinite] flex-col rounded-2xl px-4 py-2.5 shadow-xl',
            chipPos[i],
            i % 2 ? 'bg-brand text-ink' : 'bg-ink text-paper',
          )}
          style={{ animationDelay: `${i * 0.8}s` } as CSSProperties}
        >
          <span className="font-display text-xl leading-none font-bold">{k}</span>
          <span className="mt-1 text-[0.6rem] tracking-widest uppercase opacity-80">{v}</span>
        </div>
      ))}
    </div>
  )
}

/** a: light, outlined watermark, orbit rings. */
function Aa() {
  return (
    <section className="relative overflow-hidden bg-paper py-24">
      <span
        aria-hidden
        className="pointer-events-none absolute top-6 -left-4 font-display text-[9rem] leading-none font-extrabold text-transparent select-none [-webkit-text-stroke:2px_rgba(20,20,63,0.07)] md:text-[16rem]"
      >
        PRINT HUB
      </span>
      <div className="container-page relative grid items-center gap-20 lg:grid-cols-2">
        <Circle src={PHOTO.swatch} ring />
        <AboutText />
      </div>
    </section>
  )
}
/** b: navy mesh with glowing ring. */
function Ab() {
  return (
    <section className="relative overflow-hidden bg-[#0b1327] py-24 text-paper">
      <div className="absolute -top-32 -left-20 size-[32rem] rounded-full bg-brand/25 blur-[140px]" />
      <div className="absolute -right-20 bottom-0 size-[32rem] rounded-full bg-[#4a4ae0]/35 blur-[140px]" />
      <div className="dot-grid absolute inset-0 opacity-30" />
      <div className="container-page relative grid items-center gap-20 lg:grid-cols-2">
        <Circle src={PHOTO.press} ring dark />
        <AboutText dark />
      </div>
    </section>
  )
}
/** c: soft blobs, big circle plus small satellite photos. */
function Ac() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="absolute -top-24 right-0 size-[30rem] rounded-full bg-brand/15 blur-[110px]" />
      <div className="absolute bottom-0 -left-20 size-[26rem] rounded-full bg-[#4a4ae0]/10 blur-[110px]" />
      <div className="container-page relative grid items-center gap-20 lg:grid-cols-2">
        <div className="relative">
          <Circle src={PHOTO.vintage} ring />
          <img
            src={PHOTO.pantone}
            alt=""
            className="absolute -bottom-10 left-6 size-28 rounded-full object-cover shadow-xl ring-4 ring-white md:size-36"
          />
          <img
            src={PHOTO.swatch}
            alt=""
            className="absolute -top-8 right-4 size-20 rounded-full object-cover shadow-xl ring-4 ring-white md:size-24"
          />
        </div>
        <AboutText />
      </div>
    </section>
  )
}
/** d: split background with navy panel behind photo. */
function Ad() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="absolute inset-y-0 left-0 hidden w-[46%] bg-ink lg:block" />
      <div className="dot-grid absolute inset-y-0 left-0 hidden w-[46%] opacity-30 lg:block" />
      <div className="container-page relative grid items-center gap-20 lg:grid-cols-2">
        <Circle src={PHOTO.pantone} ring dark />
        <AboutText />
      </div>
    </section>
  )
}
/** e: press photograph as faded background with a frosted panel. */
function Ae() {
  return (
    <section className="relative overflow-hidden py-24">
      <img src={PHOTO.pressWide} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-white/85 backdrop-blur-[2px]" />
      <div className="container-page relative grid items-center gap-16 lg:grid-cols-2">
        <Circle src={PHOTO.press} ring />
        <div className="rounded-[2rem] bg-white/70 p-8 shadow-xl backdrop-blur">
          <AboutText />
        </div>
      </div>
    </section>
  )
}
/** f: navy gradient with diagonal gold stripes. */
function Af() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink via-ink-soft to-[#2a2a7a] py-24 text-paper">
      <div className="absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(135deg,#c9a24a_0_2px,transparent_2px_26px)]" />
      <div className="container-page relative grid items-center gap-20 lg:grid-cols-2">
        <AboutText dark />
        <Circle src={PHOTO.swatch} ring dark />
      </div>
    </section>
  )
}
/** g: CMYK halftone dots, printing themed. */
function Ag() {
  const dots = (c: string, pos: string) => (
    <div
      aria-hidden
      className={cn('absolute size-72 opacity-40 [background-size:14px_14px]', pos)}
      style={{
        backgroundImage: `radial-gradient(${c} 3px, transparent 3.5px)`,
        maskImage: 'radial-gradient(circle, #000, transparent 70%)',
      }}
    />
  )
  return (
    <section className="relative overflow-hidden bg-white py-24">
      {dots('#00aeef', '-top-10 -left-10')}
      {dots('#ec008c', 'top-1/3 -right-10')}
      {dots('#ffd400', '-bottom-10 left-1/3')}
      <div className="container-page relative grid items-center gap-20 lg:grid-cols-2">
        <Circle src={PHOTO.press} ring />
        <AboutText />
      </div>
    </section>
  )
}
/** h: centred layout with circle over a navy band. */
function Ah() {
  return (
    <section className="relative overflow-hidden bg-paper py-24">
      <div className="absolute inset-x-0 top-0 h-80 bg-ink" />
      <div className="dot-grid absolute inset-x-0 top-0 h-80 opacity-30" />
      <div className="container-page relative">
        <Circle src={PHOTO.vintage} ring dark size="size-72 md:size-96" />
        <div className="mt-16">
          <AboutText center />
        </div>
      </div>
    </section>
  )
}

const aboutOptions: [string, string, () => ReactNode][] = [
  ['A12a', 'Light, outlined watermark, orbit rings', Aa],
  ['A12b', 'Navy mesh, glowing', Ab],
  ['A12c', 'Soft blobs + satellite photos', Ac],
  ['A12d', 'Split navy panel behind photo', Ad],
  ['A12e', 'Press photo background, frosted panel', Ae],
  ['A12f', 'Navy gradient, gold stripes', Af],
  ['A12g', 'CMYK halftone dots', Ag],
  ['A12h', 'Centred, circle over navy band', Ah],
]

export default function DesignsPage() {
  const all = [...servicesOptions, ...aboutOptions]
  return (
    <div>
      <div className="sticky top-16 z-30 border-b bg-white/95 py-3 backdrop-blur md:top-20">
        <div className="container-page flex flex-wrap items-center gap-2 text-sm">
          <b className="mr-2">Pick one:</b>
          {all.map(([id, name]) => (
            <a
              key={id}
              href={`#${id}`}
              title={name}
              className="rounded-full border px-3 py-1 font-semibold hover:bg-brand hover:text-ink"
            >
              {id}
            </a>
          ))}
        </div>
      </div>
      {all.map(([id, name, C]) => (
        <div key={id} id={id} className="scroll-mt-40">
          <div className="flex items-center justify-center gap-2 bg-brand px-5 py-2 text-center text-sm font-bold text-ink">
            <BadgeCheck className="size-4" />
            Option {id}: {name}
          </div>
          <C />
        </div>
      ))}
    </div>
  )
}
