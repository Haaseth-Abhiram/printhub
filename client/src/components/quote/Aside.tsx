import { Clock, Palette, Phone, ShieldCheck } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { business } from '@/content/business'

const help = [
  { icon: Clock, title: 'Reply in 24 hours', text: 'Usually the same day.' },
  { icon: Palette, title: 'Free design help', text: 'No artwork? Our designers can help.' },
  { icon: ShieldCheck, title: 'No obligation', text: 'You approve the price and proof first.' },
]

export function QuoteAside() {
  return (
    <aside className="space-y-6 lg:sticky lg:top-24">
      <div className="rounded-2xl bg-[#101a31] p-6 text-white shadow-[0_14px_34px_-18px_rgba(16,26,49,.6)]">
        <h2 className="text-xl font-extrabold">Why request online?</h2>
        <span aria-hidden className="mt-3 block h-1 w-10 rounded-full bg-[#c4a46c]" />
        <ul className="mt-5 space-y-5">
          {help.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 110} className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#c4a46c] text-[#101a31]">
                <Icon className="size-5" strokeWidth={1.8} />
              </span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="text-sm text-white/70">{text}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
      <div className="overflow-hidden rounded-2xl border border-[#e2d8c9] bg-white shadow-[0_10px_30px_-18px_rgba(16,26,49,.3)]">
        <div className="p-6">
          <h2 className="text-xl font-extrabold text-[#101a31]">Prefer to talk?</h2>
          <p className="mt-1 text-sm text-[#68635d]">{business.hours}</p>
          <a
            href={business.phoneHref}
            className="group mt-4 inline-flex items-center gap-3 font-bold text-[#101a31]"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-[#c4a46c] transition-transform duration-200 group-hover:scale-105">
              <Phone className="size-5" />
            </span>
            <span className="group-hover:underline">{business.phoneDisplay}</span>
          </a>
        </div>
        <img
          src="/images/home/business-stationery-finished.webp"
          alt="Finished Print Hub printed stationery"
          width={600}
          height={300}
          loading="lazy"
          className="aspect-[2/1] w-full object-cover"
        />
      </div>
    </aside>
  )
}
