import { Gift, PackageCheck, Palette, Truck } from 'lucide-react'
import { Reveal } from '@/components/Reveal'

/** Existing, verified claims from the previous Gifting page. */
const perks = [
  {
    icon: Palette,
    title: 'Free design mock-up',
    text: 'See your logo on the product before you approve.',
  },
  {
    icon: Gift,
    title: 'Low minimums',
    text: 'From a single gift to thousands for your whole team.',
  },
  {
    icon: PackageCheck,
    title: 'Premium finishing',
    text: 'Foil, emboss, spot UV, ribbons and custom inserts.',
  },
  {
    icon: Truck,
    title: 'Delivery across the UAE',
    text: 'Pick up in Al Danah or have it delivered.',
  },
]

export function GiftBenefits() {
  return (
    <section className="bg-white pb-4">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
        <ul className="grid rounded-2xl bg-white shadow-[0_10px_34px_-14px_rgba(16,26,49,.25)] ring-1 ring-[#e2d8c9] sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={i * 110}
              className="flex items-start gap-4 border-[#e2d8c9] p-6 max-lg:[&:nth-child(n+2)]:border-t lg:[&:not(:first-child)]:border-l sm:max-lg:[&:nth-child(even)]:border-l sm:max-lg:[&:nth-child(2)]:border-t-0"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#101a31] text-[#c4a46c]">
                <Icon className="size-5" strokeWidth={1.7} />
              </span>
              <span>
                <span className="block font-bold text-[#101a31]">{title}</span>
                <span className="mt-1 block text-sm text-[#68635d]">{text}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
