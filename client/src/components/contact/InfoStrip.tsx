import { Clock, MapPin, Phone } from 'lucide-react'
import { InstagramIcon } from '@/components/InstagramIcon'
import { Reveal } from '@/components/Reveal'
import { business } from '@/content/business'

/** Only details already in content/business.ts; nothing is invented. */
export function InfoStrip() {
  const items: { icon: React.ElementType; label: string; value: string; href?: string }[] = [
    { icon: Phone, label: 'Call us', value: business.phoneDisplay, href: business.phoneHref },
    { icon: MapPin, label: 'Visit', value: 'Al Danah, Abu Dhabi', href: business.mapLink },
    { icon: Clock, label: 'Open', value: business.hours },
  ]
  if (business.instagram)
    items.push({
      icon: InstagramIcon,
      label: 'Instagram',
      value: '@printhubprintingservices',
      href: business.instagram,
    })

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
        <ul className="grid rounded-2xl bg-white shadow-[0_10px_34px_-14px_rgba(16,26,49,.25)] ring-1 ring-[#e2d8c9] sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, label, value, href }, i) => {
            const body = (
              <>
                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#f2ebe1] text-[#101a31] transition-colors duration-200 group-hover:bg-[#f2ebe1]">
                  <Icon className="size-5" strokeWidth={1.6} />
                  <span
                    aria-hidden
                    className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-[#c4a46c]"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-widest text-[#68635d] uppercase">
                    {label}
                  </span>
                  <span className="mt-0.5 block font-bold text-[#101a31]">{value}</span>
                </span>
              </>
            )
            const cls =
              'group flex items-center gap-4 rounded-2xl px-6 py-5 transition-colors duration-200 hover:bg-[#f2ebe1] focus-visible:ring-2 focus-visible:ring-[#c4a46c] focus-visible:outline-none'
            return (
              <Reveal
                as="li"
                key={label}
                delay={i * 110}
                className="border-[#e2d8c9] sm:max-lg:[&:nth-child(even)]:border-l sm:max-lg:[&:nth-child(n+3)]:border-t max-sm:[&:not(:first-child)]:border-t lg:[&:not(:first-child)]:border-l"
              >
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className={cls}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
