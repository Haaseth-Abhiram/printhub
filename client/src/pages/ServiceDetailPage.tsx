import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
import { PageHero } from '@/components/sections'
import { imageUrl, serviceImages } from '@/content/images'
import { ServiceOrderCta } from '@/components/cta'
import { ServiceIcon } from '@/components/ServiceIcon'
import { useService, useServices } from '@/hooks/use-services'
import NotFoundPage from './NotFoundPage'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const { data: service, isLoading, error } = useService(slug)
  const { data: all } = useServices()

  if (isLoading) return <div className="container-page py-32 text-muted-foreground">Loading…</div>
  if (error || !service) return <NotFoundPage />

  const others = all?.filter((s) => s.slug !== service.slug).slice(0, 4) ?? []

  return (
    <>
      <PageHero image={serviceImages[service.slug]} eyebrow="Service" title={service.name}>
        {service.summary}
      </PageHero>
      <section className="container-page grid gap-12 py-20 lg:grid-cols-[2fr_1fr]">
        <div>
          <Link
            to="/services"
            className="mb-8 inline-flex items-center gap-1 text-sm text-brand-deep hover:text-ink"
          >
            <ArrowLeft className="size-4" /> All services
          </Link>
          <p className="text-lg leading-relaxed">{service.description}</p>
          <h2 className="mt-10 mb-5 text-2xl font-semibold">What we offer</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-3 rounded-md border bg-white px-4 py-3">
                <Check className="size-4 shrink-0 text-brand-deep" /> {f}
              </li>
            ))}
          </ul>
        </div>
        <aside className="space-y-3">
          <h2 className="mb-4 text-lg font-semibold">Other services</h2>
          {others.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="group flex items-center gap-4 overflow-hidden rounded-md border bg-white pr-4 hover:border-brand"
            >
              {serviceImages[s.slug] ? (
                <img
                  src={imageUrl(serviceImages[s.slug].src, 160, 120)}
                  alt=""
                  loading="lazy"
                  className="h-16 w-20 shrink-0 object-cover"
                />
              ) : (
                <span className="flex h-16 w-20 shrink-0 items-center justify-center bg-paper">
                  <ServiceIcon name={s.icon} className="size-5 text-brand-deep" />
                </span>
              )}
              <span className="font-medium group-hover:text-brand-deep">{s.name}</span>
            </Link>
          ))}
        </aside>
      </section>
      <ServiceOrderCta slug={service.slug} name={service.name} />
    </>
  )
}
