import { PageHero } from '@/components/sections'
import { ServiceAdviceCta } from '@/components/cta'
import { ServiceCard, ServiceGridSkeleton } from '@/components/ServiceCard'
import { business } from '@/content/business'
import { images } from '@/content/images'
import { useServices } from '@/hooks/use-services'

export default function ServicesPage() {
  const { data: services, isLoading, isError } = useServices()
  return (
    <>
      <PageHero
        image={images.servicesHero}
        eyebrow="Our services"
        title="Design, printing and branding under one roof"
      >
        Whether you need professional graphic design, high-volume offset printing, eye-catching
        signage or branded gifts, our team in Abu Dhabi has you covered.
      </PageHero>
      <section className="container-page py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading && <ServiceGridSkeleton count={9} />}
          {isError && (
            <p className="text-muted-foreground">
              Services could not be loaded. Please call us on {business.phoneDisplay}.
            </p>
          )}
          {services?.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>
      <ServiceAdviceCta />
    </>
  )
}
