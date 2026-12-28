import { useParams } from 'react-router-dom'
import { CmykRule } from '@/components/services/CmykRule'
import { ProcessTimeline } from '@/components/services/ProcessTimeline'
import { ServicesCta } from '@/components/services/ServicesCta'
import { FeatureGrid } from '@/components/service-detail/FeatureGrid'
import { QuoteCard } from '@/components/service-detail/QuoteCard'
import { RelatedServices } from '@/components/service-detail/RelatedServices'
import { ServiceHeroSection } from '@/components/service-detail/ServiceHeroSection'
import { ctaHeading } from '@/content/service-detail'
import { serviceImages } from '@/content/images'
import { useService, useServices } from '@/hooks/use-services'
import NotFoundPage from './NotFoundPage'

/** One data-driven page for every service: content comes from the catalogue, the layout is shared. */
export default function ServiceDetailPage() {
  const { slug } = useParams()
  const { data: service, isLoading, error } = useService(slug)
  const { data: all } = useServices()

  if (isLoading) return <div className="container-page py-32 text-muted-foreground">Loading…</div>
  if (error || !service) return <NotFoundPage />

  const others = all?.filter((s) => s.slug !== service.slug) ?? []

  return (
    <>
      <ServiceHeroSection service={service} photo={serviceImages[service.slug]} />

      <section className="bg-[#f2ebe1] py-12 md:py-16">
        <div className="mx-auto grid max-w-[1440px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:gap-10 lg:px-10">
          <div className="space-y-12">
            <div>
              <CmykRule />
              <h2 className="mt-3 text-2xl font-extrabold text-[#101a31] md:text-3xl">Overview</h2>
              <div className="mt-5 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_16rem]">
                <p className="text-base leading-relaxed text-[#68635d] md:text-lg">
                  {service.description}
                </p>
                <img
                  src={`/images/services/${service.slug}.webp`}
                  alt={`${service.name}: finished Print Hub work`}
                  width={548}
                  height={458}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[548/458] w-full rounded-2xl object-cover ring-1 ring-[#e2d8c9]"
                />
              </div>
            </div>
            <div>
              <CmykRule />
              <h2 className="mt-3 text-2xl font-extrabold text-[#101a31] md:text-3xl">
                What we offer
              </h2>
              <FeatureGrid features={service.features} />
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1">
            <QuoteCard service={service} />
            <RelatedServices others={others} />
          </aside>
        </div>
      </section>

      <ProcessTimeline />
      <ServicesCta heading={ctaHeading[service.slug] ?? 'Ready to make it print?'} />
    </>
  )
}
