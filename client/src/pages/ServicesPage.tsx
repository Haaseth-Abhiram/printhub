import { ServicesHero } from '@/components/services/ServicesHero'
import { StatsStrip } from '@/components/services/StatsStrip'
import { ProcessTimeline } from '@/components/services/ProcessTimeline'
import { ServicesCta } from '@/components/services/ServicesCta'
import { CmykRule } from '@/components/services/CmykRule'
import { ServiceCardSkeleton, ServicePhotoCard } from '@/components/services/ServicePhotoCard'
import { Reveal } from '@/components/Reveal'
import { business } from '@/content/business'
import { useServices } from '@/hooks/use-services'

export default function ServicesPage() {
  const { data: services, isLoading, isError } = useServices()
  return (
    <>
      <ServicesHero />
      <StatsStrip />

      <section
        id="services-list"
        aria-labelledby="sv-heading"
        className="scroll-mt-24 bg-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <CmykRule />
            <h2 id="sv-heading" className="mt-3 text-3xl font-extrabold text-[#101a31] md:text-4xl">
              Our printing &amp; branding services
            </h2>
          </Reveal>
          <ul className="sv-grid mt-8">
            {isLoading &&
              Array.from({ length: 10 }, (_, i) => (
                <li key={i}>
                  <ServiceCardSkeleton />
                </li>
              ))}
            {services?.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 5) * 70}>
                <ServicePhotoCard service={s} />
              </Reveal>
            ))}
          </ul>
          {isError && (
            <p className="mt-6 text-[#68635d]">
              Services could not be loaded. Please call us on {business.phoneDisplay}.
            </p>
          )}
        </div>
      </section>

      <ProcessTimeline />
      <ServicesCta />
    </>
  )
}
