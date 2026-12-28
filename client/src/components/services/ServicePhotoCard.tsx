import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { serviceImages } from '@/content/images'
import type { Service } from '@/lib/api'

/** Finished, branded product photograph shown at all times; hover only zooms it slightly. */
const media: Record<string, { img: string; alt: string }> = {
  'graphic-design': {
    img: 'graphic-design',
    alt: 'Branding design workspace with printed geometric identity samples',
  },
  'offset-printing': {
    img: 'offset-printing',
    alt: 'Offset press printing luxury brochures',
  },
  'digital-printing': {
    img: 'digital-printing',
    alt: 'Wide-format printer producing an Abu Dhabi waterfront print',
  },
  signage: {
    img: 'signage-large-format',
    alt: 'Premium navy and gold illuminated shop sign',
  },
  'acrylic-displays': {
    img: 'acrylic-displays',
    alt: 'Frosted acrylic display holding navy brochures',
  },
  'wooden-displays': {
    img: 'wooden-displays',
    alt: 'Natural oak three-tier display stand',
  },
  'fabric-printing': {
    img: 'fabric-apparel-printing',
    alt: 'Premium printed apparel set with geometric patterns',
  },
  'vehicle-branding': {
    img: 'vehicle-branding',
    alt: 'Delivery van wrapped in Abu Dhabi branding graphics',
  },
  'corporate-gifts': {
    img: 'corporate-gifts',
    alt: 'Luxury navy gift box with gold accents',
  },
  events: {
    img: 'event-branding',
    alt: 'Modern Abu Dhabi trade show booth with branded backdrop',
  },
}

export function ServicePhotoCard({ service }: { service: Service }) {
  const m = media[service.slug]
  const src = m ? `/images/services/${m.img}.webp` : serviceImages[service.slug]?.src
  const alt = m?.alt ?? serviceImages[service.slug]?.alt ?? service.name

  return (
    <Link
      to={`/services/${service.slug}`}
      className="sv-card group flex h-full flex-col overflow-hidden rounded-xl border border-[#e5dcd0] bg-white shadow-[0_1px_2px_rgba(16,26,49,.04)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-[3px] hover:border-[#c4a46c] hover:shadow-[0_8px_18px_-12px_rgba(16,26,49,.2)] focus-visible:-translate-y-[3px] focus-visible:border-[#c4a46c] focus-visible:ring-2 focus-visible:ring-[#c4a46c] focus-visible:outline-none"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f2ebe1]">
        <div className="sv-media absolute inset-0">
          {src && (
            <img
              src={src}
              alt={alt}
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          )}
        </div>
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 px-4 py-4">
        <div className="min-w-0">
          <h3 className="font-display text-base leading-snug font-bold text-[#101a31]">
            {service.name}
          </h3>
          <p className="mt-1.5 line-clamp-3 text-[13px] leading-snug text-[#68635d]">
            {service.summary}
          </p>
        </div>
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#101a31] text-white transition-colors duration-300 group-hover:bg-[#c4a46c] group-hover:text-[#101a31] group-focus-visible:bg-[#c4a46c] group-focus-visible:text-[#101a31]">
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

export function ServiceCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#e5dcd0] bg-white">
      <div className="aspect-[4/3] animate-pulse bg-[#ece3d6]" />
      <div className="space-y-2 px-4 py-4">
        <div className="h-4 w-2/3 animate-pulse rounded bg-[#ece3d6]" />
        <div className="h-3 w-full animate-pulse rounded bg-[#ece3d6]" />
      </div>
    </div>
  )
}
