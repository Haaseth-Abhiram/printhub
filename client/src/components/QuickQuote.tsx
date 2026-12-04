import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check, Phone } from 'lucide-react'
import { BrandStrip } from '@/components/fx'
import { business } from '@/content/business'
import { useServices } from '@/hooks/use-services'

/** Glass card in the hero: pick a service and continue to the full quote form pre-filled. */
export function QuickQuote() {
  const { data: services } = useServices()
  const [slug, setSlug] = useState('')
  const navigate = useNavigate()

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        navigate(slug ? `/quote?service=${encodeURIComponent(slug)}` : '/quote')
      }}
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-ink/70 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
    >
      <div className="absolute inset-x-0 top-0">
        <BrandStrip />
      </div>
      <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">Free quote</p>
      <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">What do you need printed?</h2>

      <label htmlFor="hero-service" className="mt-6 block text-sm text-paper/70">
        Choose a service
      </label>
      <select
        id="hero-service"
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        className="mt-2 h-12 w-full rounded-lg border border-white/15 bg-white/5 px-4 text-paper outline-none focus:border-brand focus:ring-2 focus:ring-brand/40"
      >
        <option value="" className="text-ink">
          Not sure yet, help me choose
        </option>
        {services?.map((s) => (
          <option key={s.slug} value={s.slug} className="text-ink">
            {s.name}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="group mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand to-[#ecd28a] font-semibold text-ink shadow-lg shadow-brand/25 transition hover:-translate-y-0.5"
      >
        Continue to quote
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </button>

      <ul className="mt-5 grid gap-2 text-sm text-paper/70">
        {[
          'Reply usually the same day',
          'Upload artwork or let us design it',
          'Proof approved before we print',
        ].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <Check className="size-4 text-[#8dc63f]" /> {t}
          </li>
        ))}
      </ul>
      <p className="mt-5 border-t border-white/10 pt-4 text-sm text-paper/60">
        Prefer to talk?{' '}
        <a
          href={business.phoneHref}
          className="inline-flex items-center gap-1.5 font-medium text-paper hover:text-brand"
        >
          <Phone className="size-3.5" /> {business.phoneDisplay}
        </a>
      </p>
    </form>
  )
}
