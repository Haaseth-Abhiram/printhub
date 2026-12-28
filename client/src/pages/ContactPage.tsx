import { ContactHero } from '@/components/contact/ContactHero'
import { InfoStrip } from '@/components/contact/InfoStrip'
import { MessageForm } from '@/components/contact/MessageForm'
import { VisitCard } from '@/components/contact/VisitCard'

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <InfoStrip />
      <section className="bg-[#f2ebe1] py-12 md:py-16">
        <div className="mx-auto grid max-w-[1440px] items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-10">
          <MessageForm />
          <VisitCard />
        </div>
      </section>
    </>
  )
}
