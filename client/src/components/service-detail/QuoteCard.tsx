import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button-variants'
import { business } from '@/content/business'
import type { Service } from '@/lib/api'

export function QuoteCard({ service }: { service: Service }) {
  return (
    <div className="rounded-2xl border border-[#e2d8c9] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(16,26,49,.3)]">
      <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-[#c4a46c]" />
      <h2 className="text-xl font-extrabold text-[#101a31]">Order {service.name.toLowerCase()}</h2>
      <p className="mt-2 text-sm text-[#68635d]">Takes two minutes. No obligation.</p>
      <Link
        to={`/quote?service=${service.slug}`}
        className={`${buttonVariants({ size: 'lg' })} mt-5 w-full bg-[#c4a46c] font-semibold text-[#101a31] hover:bg-[#c4a46c]/90`}
      >
        Start my quote <ArrowRight className="size-4" />
      </Link>
      <a
        href={business.phoneHref}
        className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-[#101a31] hover:underline"
      >
        <Phone className="size-4" /> {business.phoneDisplay}
      </a>
    </div>
  )
}
