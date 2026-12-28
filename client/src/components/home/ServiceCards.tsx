import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { prefersReducedMotion } from '@/hooks/use-motion'
import { SectionTitle } from './Section'

type Card = {
  slug: string
  title: string
  text: string
  img: string
  alt: string
}

const cards: Card[] = [
  {
    slug: 'corporate-gifts',
    title: 'Corporate Gifts & Branding',
    text: 'Branded gift sets, mugs and notebooks for clients and teams.',
    img: 'corporate-gifts',
    alt: 'Luxury corporate gift box with a navy notebook, pen and gold accents',
  },
  {
    slug: 'digital-printing',
    title: 'Digital & Offset Printing',
    text: 'Sharp prints for brochures, flyers, posters and large runs.',
    img: 'digital-offset-printing',
    alt: 'Luxury Abu Dhabi brochures coming off a printing press',
  },
  {
    slug: 'signage',
    title: 'Signage & Large Format',
    text: 'Shop signs, banners and large graphics that stand out.',
    img: 'signage-large-format',
    alt: 'Premium storefront sign and window graphic',
  },
  {
    slug: 'graphic-design',
    title: 'Graphic Design',
    text: 'Logos, layouts and artwork prepared for print.',
    img: 'graphic-design',
    alt: 'Designer crafting a brand identity at a workspace',
  },
  {
    slug: 'fabric-printing',
    title: 'Apparel Printing',
    text: 'Custom printed T-shirts, polos and uniforms.',
    img: 'apparel-printing',
    alt: 'Premium printed apparel arranged on stone',
  },
  {
    slug: 'offset-printing',
    title: 'Business Stationery',
    text: 'Business cards, letterheads and branded stationery.',
    img: 'business-stationery',
    alt: 'Gold-foiled business cards and stationery ensemble',
  },
]

function ServiceCard({ c }: { c: Card }) {
  return (
    <Link
      to={`/services/${c.slug}`}
      className="ph-svc-card group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e4ddd0] bg-white shadow-[0_2px_8px_-2px_rgba(16,26,49,.08)] transition-[transform,border-color,box-shadow] duration-[400ms] ease-out hover:-translate-y-[3px] hover:border-brand hover:shadow-[0_12px_24px_-14px_rgba(16,26,49,.22)] focus-visible:-translate-y-[3px] focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f2ebe1]">
        <img
          src={`/images/home/svc-${c.img}.webp`}
          alt={c.alt}
          width={1000}
          height={625}
          loading="lazy"
          decoding="async"
          className="ph-svc-img size-full object-cover"
        />
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 p-4">
        <div>
          <h3 className="font-display text-base font-semibold text-navy">{c.title}</h3>
          <p className="mt-1 text-sm leading-snug text-[#706b63]">{c.text}</p>
        </div>
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-brand text-brand transition-colors duration-[400ms] group-hover:bg-brand group-hover:text-navy group-focus-visible:bg-brand group-focus-visible:text-navy">
          <ArrowRight className="size-4 transition-transform duration-[400ms] ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

export function ServiceCards() {
  const listRef = useRef<HTMLUListElement>(null)
  const [entered, setEntered] = useState(() => typeof IntersectionObserver === 'undefined')

  // the cards enter once, when the section first scrolls into view
  useEffect(() => {
    const el = listRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setEntered(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const motion = !prefersReducedMotion()
  return (
    <section aria-labelledby="home-services" className="bg-pearl py-10 md:py-12">
      <div className="home-container">
        <Reveal>
          <SectionTitle id="home-services">Our Printing Services</SectionTitle>
          <p className="mx-auto mt-4 max-w-xl text-center text-[#706b63]">
            Printing, branding and gifting solutions for your business.
          </p>
        </Reveal>
        <ul ref={listRef} className="mx-auto mt-8 grid max-w-[1080px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <li
              key={c.slug}
              className={motion ? (entered ? 'ph-svc-in' : 'ph-svc-pre') : undefined}
              style={entered ? { animationDelay: `${i * 85}ms` } : undefined}
            >
              <ServiceCard c={c} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
