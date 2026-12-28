import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CmykRule } from '@/components/services/CmykRule'
import { giftCategories as allCategories } from '@/content/gifts'
import { cn } from '@/lib/utils'

const FADE_MS = 100 // out + in = a 200 ms transition between categories

/** Gifting & packaging catalogue: category pills filter finished-product cards that lead to the quote form. */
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
  const [fading, setFading] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const choose = (id: string) => {
    if (id === tab) return
    window.clearTimeout(timer.current)
    setFading(true)
    timer.current = window.setTimeout(() => {
      setTab(id)
      setFading(false)
    }, FADE_MS)
  }

  const current = giftCategories.find((c) => c.id === tab)
  const items = current ? current.items.map((i) => ({ ...i, cat: current.label })) : all

  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <CmykRule />
        <h2 className="mt-3 text-3xl font-extrabold text-[#101a31] md:text-4xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-[#68635d]">
          {packaging
            ? 'Branded corporate gifts, luxury boxes and packaging, made to give your brand a lasting impression.'
            : 'Branded corporate gifts, made to give your brand a lasting impression.'}
        </p>

        <div
          role="tablist"
          aria-label="Gift categories"
          className="-mx-4 mt-7 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {[{ id: 'all', label: 'All' }, ...giftCategories].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={tab === c.id}
              onClick={() => choose(c.id)}
              className={cn(
                'shrink-0 rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#c4a46c] focus-visible:outline-none',
                tab === c.id
                  ? 'border-[#c4a46c] bg-[#c4a46c] text-[#101a31]'
                  : 'border-[#e2d8c9] bg-white text-[#101a31] hover:border-[#c4a46c] hover:bg-[#f2ebe1]',
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <ul
          className="grid grid-cols-2 gap-3 transition-opacity ease-out sm:gap-5 md:grid-cols-3 xl:grid-cols-4"
          style={{ opacity: fading ? 0 : 1, transitionDuration: `${FADE_MS}ms` }}
        >
          {items.map((item) => (
            <li key={item.name}>
              <Link
                to="/quote?service=corporate-gifts"
                className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#e6d9b8] bg-[#fdfaf2] shadow-[0_1px_3px_rgba(16,26,49,.06)] transition-all duration-300 hover:-translate-y-[3px] hover:border-[#d8c08a] hover:shadow-[0_0_0_3px_rgba(216,192,138,.25),0_14px_30px_-16px_rgba(16,26,49,.3)] focus-visible:-translate-y-[3px] focus-visible:border-[#c4a46c] focus-visible:ring-2 focus-visible:ring-[#c4a46c] focus-visible:outline-none"
              >
                <div className="aspect-square overflow-hidden bg-[#faf6ec]">
                  <img
                    src={item.image}
                    alt={item.name}
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 items-start justify-between gap-2 p-3 sm:p-4">
                  <div className="min-w-0">
                    <h3 className="text-sm leading-snug font-bold text-[#101a31] sm:text-base">
                      {item.name}
                    </h3>
                    <p className="mt-1 hidden text-[13px] leading-snug text-[#68635d] sm:block">
                      {item.note}
                    </p>
                  </div>
                  <ArrowRight className="mt-0.5 size-4 shrink-0 text-[#101a31] transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
