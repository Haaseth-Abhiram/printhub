import { HeroBanner } from '@/components/HeroBanner'
import { ServicesShowcase } from '@/components/HomeSections'
import { AboutSection, HowItWorks } from '@/components/HomeSections2'
import { PerkBar } from '@/components/HomeExtras'
import { QuoteBandCta } from '@/components/cta'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <PerkBar />
      <ServicesShowcase />
      <AboutSection />
      <HowItWorks />
      <QuoteBandCta />
    </>
  )
}
