import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react'
import { business } from '@/content/business'

export function VisitCard() {
  const rows = [
    { icon: MapPin, text: business.addressLines.join(', ') },
    { icon: Clock, text: business.hours },
    { icon: Phone, text: business.phoneDisplay, href: business.phoneHref },
  ]
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#e2d8c9] bg-white shadow-[0_10px_30px_-18px_rgba(16,26,49,.3)]">
      <div className="p-6 md:p-8">
        <h2 className="text-2xl font-extrabold text-[#101a31] md:text-3xl">Visit our shop</h2>
        <span aria-hidden className="mt-3 block h-1 w-10 rounded-full bg-[#c4a46c]" />
        <p className="mt-4 text-lg font-bold text-[#101a31]">{business.legalName}</p>
        <ul className="mt-4 space-y-3">
          {rows.map(({ icon: Icon, text, href }) => (
            <li key={text} className="flex items-start gap-3 text-[#68635d]">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f2ebe1] text-[#101a31]">
                <Icon className="size-4" strokeWidth={1.8} />
              </span>
              {href ? (
                <a href={href} className="pt-1 hover:text-[#101a31] hover:underline">
                  {text}
                </a>
              ) : (
                <span className="pt-1">{text}</span>
              )}
            </li>
          ))}
        </ul>
        <a
          href={business.mapLink}
          target="_blank"
          rel="noreferrer"
          className="group mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#c4a46c] px-6 text-sm font-semibold text-[#101a31] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_-8px_rgba(196,164,108,.7)] focus-visible:ring-2 focus-visible:ring-[#101a31] focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Get directions
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
      <iframe
        title="Print Hub location map"
        src={business.mapEmbed}
        className="min-h-72 w-full flex-1 border-t border-[#e2d8c9]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
