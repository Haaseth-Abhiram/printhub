import { Link } from 'react-router-dom'
import { ArrowRight, Gift, Palette, PackageCheck, Truck } from 'lucide-react'
import { GiftCatalogue } from '@/components/GiftCatalogue'
import { PageHero } from '@/components/sections'
import { buttonVariants } from '@/components/ui/button-variants'
import { QuoteBandCta } from '@/components/cta'
import { techniques } from '@/content/gifts'
import { images } from '@/content/images'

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

export default function GiftsPage() {
  return (
    <>
      <PageHero
        eyebrow="Gifting & packaging"
        title="Corporate gifts and packaging that leave an impression"
        image={images.contactHero}
      >
        <p>
          Mugs, pens, apparel, boxes, bags and more, branded with your logo using the technique that
          suits the product.
        </p>
        <div className="mt-8">
          <Link to="/quote?service=corporate-gifts" className={buttonVariants({ size: 'lg' })}>
            Request a gift quote <ArrowRight className="size-4" />
          </Link>
        </div>
      </PageHero>

      <section className="relative z-10 -mt-16 md:-mt-20">
        <div className="container-page">
          <ul className="grid overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
            {perks.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="group flex items-start gap-4 p-6 transition hover:bg-paper"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ink text-brand transition group-hover:bg-brand group-hover:text-ink">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-bold">{title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GiftCatalogue title="Our gifting & packaging catalogue" />

      <section className="bg-ink py-16 text-paper md:py-20">
        <div className="container-page">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-brand uppercase">
            Branding techniques
          </p>
          <h2 className="max-w-2xl text-3xl font-semibold md:text-4xl">
            The right technique for every product
          </h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {techniques.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm transition hover:border-brand hover:text-brand"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteBandCta />
    </>
  )
}
