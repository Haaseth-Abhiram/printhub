import { GiftBenefits } from '@/components/gifts/GiftBenefits'
import { GiftHero } from '@/components/gifts/GiftHero'
import { GiftCatalogue } from '@/components/GiftCatalogue'
import { ServicesCta } from '@/components/services/ServicesCta'
import { CmykRule } from '@/components/services/CmykRule'
import { techniques } from '@/content/gifts'

export default function GiftsPage() {
  return (
    <>
      <GiftHero />
      <GiftBenefits />
      <GiftCatalogue title="Our gifting & packaging catalogue" />

      <section className="bg-[#101a31] py-14 text-white md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <CmykRule />
          <p className="mt-4 mb-3 text-xs font-semibold tracking-[0.25em] text-[#c4a46c] uppercase">
            Branding techniques
          </p>
          <h2 className="max-w-2xl text-3xl font-extrabold md:text-4xl">
            The right technique for every product
          </h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {techniques.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/25 px-5 py-2.5 text-sm transition-colors duration-200 hover:border-[#c4a46c] hover:text-[#c4a46c]"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-white pt-14 md:pt-20">
        <ServicesCta
          heading="Make your next corporate gift memorable."
          label="Request a gift quote"
          to="/quote?service=corporate-gifts"
        />
      </div>
    </>
  )
}
