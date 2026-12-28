import { Palette, Printer, Gift } from 'lucide-react'
import { AboutHero } from '@/components/about/AboutHero'
import { CraftGallery } from '@/components/about/CraftGallery'
import { Values } from '@/components/about/Values'
import { VisionMissionCards } from '@/components/about/VisionMission'
import { WhoWeAre } from '@/components/about/WhoWeAre'
import { ProcessTimeline, type ProcessStep } from '@/components/services/ProcessTimeline'
import { ServicesCta } from '@/components/services/ServicesCta'
import { StatsStrip, type StatItem } from '@/components/services/StatsStrip'
import { business } from '@/content/business'

/** Existing highlights, wording unchanged. */
const stats: StatItem[] = [
  { value: 10, text: '', suffix: '+', label: 'Print & branding services', accent: '#00A9E0' },
  { value: 24, text: '', suffix: 'h', label: 'Typical quote turnaround', accent: '#EC008C' },
  { value: 1, text: '', suffix: '', label: 'Team, design to delivery', accent: '#c4a46c' },
  { value: 7, text: '', suffix: ' days', label: 'Open every day, 9am to 10pm', accent: '#00A9E0' },
]

/** Existing "what we do" descriptions. */
const workflow: ProcessStep[] = [
  {
    Icon: Palette,
    title: 'Design',
    text: 'Logos, brand collaterals and artwork prepared by our in-house designers, with a proof for your approval.',
  },
  {
    Icon: Printer,
    title: 'Print',
    text: 'Digital, offset and large format printing for stationery, brochures, banners and signage.',
  },
  {
    Icon: Gift,
    title: 'Brand',
    text: 'Your logo on gifts, apparel, drinkware and vehicles, using the right technique for each item.',
  },
]

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <StatsStrip stats={stats} />
      <WhoWeAre />
      <ProcessTimeline
        id="about-workflow"
        heading="From the first idea to the finished product."
        steps={workflow}
      />
      <VisionMissionCards />
      <Values />
      <CraftGallery />
      <ProcessTimeline id="about-process" />
      <ServicesCta
        heading="Have a print job in mind?"
        label="Request a quote"
        to="/quote"
        secondary={{ label: `Call us ${business.phoneDisplay}`, href: business.phoneHref }}
      />
    </>
  )
}
