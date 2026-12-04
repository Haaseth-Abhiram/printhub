import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Gift } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/sections'
import { giftCategories as allCategories } from '@/content/gifts'
import { cn } from '@/lib/utils'

/** Tabbed gifting & packaging catalogue with product tiles that lead to the quote form. */
export function GiftCatalogue({
  title = 'Gifts people remember',
  packaging = true,
}: {
  title?: string
  packaging?: boolean
}) {
  const giftCategories = packaging
    ? allCategories
    : allCategories.filter((c) => c.id !== 'packaging')
  const all = giftCategories.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.label })))
  const [tab, setTab] = useState('all')
  const items =
    tab === 'all'
      ? all
      : giftCategories
          .find((c) => c.id === tab)!
          .items.map((i) => ({ ...i, cat: giftCategories.find((c) => c.id === tab)!.label }))

  return (
    <section className="container-page py-16 md:py-24">
      <SectionHeading eyebrow={packaging ? 'Gifting & packaging' : 'Gifting'} title={title}>
        {packaging
          ? 'Branded corporate gifts, luxury boxes and packaging, made to give your brand a reason to be remembered.'
          : 'Branded corporate gifts, made to give your brand a reason to be remembered.'}
      </SectionHeading>

      <div
        role="tablist"
        aria-label="Gift categories"
        className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {[{ id: 'all', label: 'All' }, ...giftCategories].map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={tab === c.id}
            onClick={() => setTab(c.id)}
            className={cn(
              'shrink-0 rounded-full border px-5 py-2 text-sm font-medium transition',
              tab === c.id
                ? 'border-ink bg-ink text-paper'
                : 'border-border bg-white text-ink hover:border-brand',
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal as="li" key={item.name} delay={(i % 4) * 80}>
            <Link
              to="/quote?service=corporate-gifts"
              className="group relative block overflow-hidden rounded-2xl bg-ink shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={`${item.image}?auto=format&fit=crop&q=75&w=560&h=700`}
                  alt={item.name}
                  loading="lazy"
                  className="size-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-ink uppercase backdrop-blur">
                <Gift className="size-3 text-brand-deep" /> {item.cat}
              </span>
              <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-brand text-ink opacity-0 transition group-hover:opacity-100">
                <ArrowUpRight className="size-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-paper sm:p-5">
                <h3 className="text-base leading-tight font-semibold sm:text-lg">{item.name}</h3>
                <p className="mt-1 hidden text-xs text-paper/70 sm:block">{item.note}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
