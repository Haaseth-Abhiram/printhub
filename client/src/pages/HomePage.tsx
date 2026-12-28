import { Hero } from '@/components/home/Hero'
import { Benefits } from '@/components/home/Benefits'
import { ServiceCards } from '@/components/home/ServiceCards'
import { AboutPartner } from '@/components/home/AboutPartner'
import { Workflow } from '@/components/home/Workflow'
import { QuoteBanner } from '@/components/home/QuoteBanner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <ServiceCards />
      <AboutPartner />
      <Workflow />
      <QuoteBanner />
    </>
  )
}
