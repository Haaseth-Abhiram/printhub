import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CmykRule } from './CmykRule'
import { Reveal } from '@/components/Reveal'

export function ServicesCta({
  heading = 'Ready to make it print?',
  label = 'Get a Quote',
  to = '/quote',
  secondary,
}: {
  heading?: string
  label?: string
  to?: string
  secondary?: { label: string; href: string }
}) {
  return (
    <section className="bg-white pb-14 md:pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 rounded-[22px] bg-[#101a31] px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-7">
              <CmykRule />
              <h2 className="text-2xl font-extrabold text-white md:text-3xl">{heading}</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to={to}
                className="group inline-flex h-12 items-center gap-2 rounded-lg bg-[#c4a46c] px-7 text-base font-semibold text-[#101a31] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_-8px_rgba(196,164,108,.7)] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                {label}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              {secondary && (
                <a
                  href={secondary.href}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/40 px-7 text-base font-semibold text-white transition-colors duration-200 hover:border-[#c4a46c] hover:text-[#c4a46c] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  {secondary.label}
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
