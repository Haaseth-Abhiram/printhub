import { useEffect, useRef, useState } from 'react'
import { Clock3, PenLine, Store, Truck } from 'lucide-react'

/** Same four commitments as before (copy unchanged from the previous PerkBar). */
const perks = [
  {
    icon: Clock3,
    title: 'Quote in 24 hours',
    text: 'Send details, get a price fast',
    anim: 'ph-i-tick',
  },
  {
    icon: PenLine,
    title: 'Free design help',
    text: 'In-house artwork & proofs',
    anim: 'ph-i-write',
  },
  {
    icon: Store,
    title: 'Walk-in shop',
    text: 'Al Danah, Abu Dhabi',
    anim: 'ph-i-pop',
  },
  {
    icon: Truck,
    title: 'Pickup or delivery',
    text: 'Across the UAE for bulk jobs',
    anim: 'ph-i-drive',
  },
]

export function Benefits() {
  const ref = useRef<HTMLElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setOn(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => e?.isIntersecting && (setOn(true), io.disconnect()),
      {
        threshold: 0.4,
      },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section
      ref={ref}
      aria-label="Why Print Hub"
      className={`border-y border-border bg-white ${on ? 'ph-seq-on' : ''}`}
    >
      <ul className="home-container grid sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
        {perks.map(({ icon: Icon, title, text, anim }, i) => (
          <li key={title} className="group flex items-center gap-4 px-4 py-5 lg:px-7">
            <span
              className={`ph-icon ph-seq ${anim} shrink-0 text-navy`}
              style={{ animationDelay: `${i * 160}ms` }}
            >
              <Icon className="size-9" strokeWidth={1.6} />
            </span>
            <span className="ph-seq" style={{ animationDelay: `${i * 160 + 90}ms` }}>
              <span className="block font-display text-[0.95rem] font-semibold text-navy">
                {title}
              </span>
              <span className="block text-sm text-muted-foreground">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
