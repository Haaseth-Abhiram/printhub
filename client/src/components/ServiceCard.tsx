import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ServiceIcon } from '@/components/ServiceIcon'
import { imageUrl, serviceImages } from '@/content/images'
import type { Service } from '@/lib/api'
import { Reveal } from '@/components/Reveal'

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const image = serviceImages[service.slug]
  return (
    <Reveal delay={(index % 3) * 120} className="h-full">
      <Link
        to={`/services/${service.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-lg border bg-white transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-xl"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
          {image && (
            <img
              src={imageUrl(image.src, 640, 400)}
              alt={image.alt}
              loading="lazy"
              className="size-full object-cover transition duration-700 group-hover:scale-110"
            />
          )}
          <span className="absolute top-4 right-4 rounded-full bg-ink/70 px-2.5 py-1 font-display text-xs text-brand backdrop-blur">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="relative flex flex-1 flex-col p-6 pt-10">
          <span className="absolute -top-6 left-6 flex size-12 items-center justify-center rounded-md bg-ink text-brand shadow-lg ring-4 ring-white transition duration-300 group-hover:-translate-y-1 group-hover:bg-brand group-hover:text-white">
            <ServiceIcon name={service.icon} className="size-6" />
          </span>
          <h3 className="text-xl font-semibold">{service.name}</h3>
          <p className="mt-2 flex-1 text-sm text-muted-foreground">{service.summary}</p>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-deep group-hover:text-ink">
            Learn more <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

export function ServiceGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-96 animate-pulse rounded-lg border bg-white/60" />
      ))}
    </>
  )
}
