import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react'
import { PageHero } from '@/components/sections'
import { imageUrl, serviceImages } from '@/content/images'
import { ServiceIcon } from '@/components/ServiceIcon'
import { buttonVariants } from '@/components/ui/button-variants'
import { business } from '@/content/business'
import { useService, useServices } from '@/hooks/use-services'
import NotFoundPage from './NotFoundPage'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const { data: service, isLoading, error } = useService(slug)
  const { data: all } = useServices()

  if (isLoading) return <div className="container-page py-32 text-muted-foreground">Loading…</div>
  if (error || !service) return <NotFoundPage />

  const others = all?.filter((s) => s.slug !== service.slug).slice(0, 5) ?? []
  const photo = serviceImages[service.slug]

  return (
    <>
      <PageHero image={photo} eyebrow={service.name} title={service.name}>
        {service.summary}
      </PageHero>

      <section className="relative z-10 -mt-16 pb-16 md:-mt-20 md:pb-24">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[1.8fr_1fr]">
          <div className="overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5">
            {photo && (
              <img
                src={imageUrl(photo.src, 1200, 560)}
                alt={photo.alt}
                className="aspect-[21/9] w-full object-cover"
              />
            )}
            <div className="p-6 md:p-10">
              <Link
                to="/services"
                className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-brand-deep hover:text-ink"
              >
                <ArrowLeft className="size-4" /> All services
              </Link>
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
                Overview
              </p>
              <p className="text-lg leading-relaxed text-ink/90">{service.description}</p>

              <h2 className="mt-10 text-2xl font-bold">What we offer</h2>
              <span aria-hidden className="mt-3 block h-[3px] w-12 rounded-full bg-brand" />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 rounded-xl border bg-paper/60 px-4 py-3.5 text-sm font-medium transition hover:border-brand hover:bg-white"
                  >
                    <CheckCircle2 className="size-5 shrink-0 text-brand-deep" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-ink p-6 text-paper shadow-xl">
              <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">
                Get a price
              </p>
              <h2 className="mt-2 text-xl font-bold">Order {service.name.toLowerCase()}</h2>
              <p className="mt-2 text-sm text-paper/75">Takes two minutes. No obligation.</p>
              <Link
                to={`/quote?service=${service.slug}`}
                className={buttonVariants({ size: 'lg', className: 'mt-5 w-full rounded-full' })}
              >
                Start my quote <ArrowRight className="size-4" />
              </Link>
              <a
                href={business.phoneHref}
                className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-paper/85 hover:text-brand"
              >
                <Phone className="size-4" /> {business.phoneDisplay}
              </a>
            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold">Other services</h2>
              <div className="space-y-2">
                {others.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-paper"
                  >
                    {serviceImages[s.slug] ? (
                      <img
                        src={imageUrl(serviceImages[s.slug].src, 160, 120)}
                        alt=""
                        loading="lazy"
                        className="size-12 shrink-0 rounded-lg object-cover"
                      />
                    ) : (
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-paper">
                        <ServiceIcon name={s.icon} className="size-5 text-brand-deep" />
                      </span>
                    )}
                    <span className="flex-1 text-sm font-medium group-hover:text-brand-deep">
                      {s.name}
                    </span>
                    <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-brand-deep" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
