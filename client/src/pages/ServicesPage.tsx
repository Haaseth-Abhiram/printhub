import { PageHero, SectionHeading } from '@/components/sections'
import { ServiceAdviceCta } from '@/components/cta'
import { HowItWorks } from '@/components/HomeSections2'
import { ServiceCard, ServiceGridSkeleton } from '@/components/ServiceCard'
import { business } from '@/content/business'
import { images } from '@/content/images'
import { useServices } from '@/hooks/use-services'

const stats = [
  ['10+', 'Print & branding services'],
  ['24h', 'Typical quote turnaround'],
  ['Free', 'Design help and proofs'],
  ['7 days', 'Open every day'],
]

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

      <section className="relative z-10 -mt-16 md:-mt-20">
        <div className="container-page">
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 md:grid-cols-4 md:divide-x">
            {stats.map(([k, v]) => (
              <div key={v} className="px-6 py-7 text-center">
                <dt className="font-display text-3xl font-bold text-ink">{k}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            center
            eyebrow="What we offer"
            title="Everything your business needs to print"
          >
            Choose a service to see what is included, or request a quote and we will recommend the
            right option.
          </SectionHeading>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>
      </section>

      <HowItWorks />
      <ServiceAdviceCta />
    </>
  )
}
