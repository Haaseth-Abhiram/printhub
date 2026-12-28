import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { imageUrl, serviceImages } from '@/content/images'
import type { Service } from '@/lib/api'

export function RelatedServices({ others }: { others: Service[] }) {
  return (
    <div className="rounded-2xl border border-[#e2d8c9] bg-white p-4">
      <h2 className="mb-2 text-lg font-extrabold text-[#101a31]">Other services</h2>
      <ul className="space-y-0.5">
        {others.map((s) => (
          <li key={s.slug}>
            <Link
              to={`/services/${s.slug}`}
              className="group flex items-center gap-3 rounded-xl p-1 transition-colors duration-200 hover:bg-[#f2ebe1] focus-visible:bg-[#f2ebe1] focus-visible:ring-2 focus-visible:ring-[#c4a46c] focus-visible:outline-none"
            >
              <span className="size-10 shrink-0 overflow-hidden rounded-lg bg-[#f2ebe1]">
                <img
                  src={`/images/services/${s.slug}.webp`}
                  onError={(e) => {
                    const fallback = serviceImages[s.slug]
                    if (fallback) e.currentTarget.src = imageUrl(fallback.src, 160, 120)
                  }}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </span>
              <span className="flex-1 text-sm font-semibold text-[#101a31]">{s.name}</span>
              <ArrowRight className="size-4 text-[#68635d] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#101a31]" />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        to="/services"
        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#101a31] hover:underline"
      >
        View all services <ArrowRight className="size-4" />
      </Link>
    </div>
  )
}
