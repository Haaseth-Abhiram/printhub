import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/Reveal'

export function QuoteBanner() {
  return (
    <section className="bg-white pb-12">
      <div className="home-container">
        <Reveal>
          <div className="rounded-2xl bg-navy px-6 py-9 md:px-12 md:py-10">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
              <div className="max-w-xl">
                <h2 className="text-2xl leading-tight font-extrabold text-white md:text-3xl">
                  Get a quote for your next print project.
                </h2>
                <p className="mt-2 text-sm text-white/70 md:text-base">
                  Tell us what you need and our team will get back to you quickly.
                </p>
              </div>
              <Link
                to="/quote"
                className="ph-arrow-btn inline-flex h-12 shrink-0 items-center gap-2 rounded-lg bg-brand px-7 font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:brightness-95"
              >
                Get a quote <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
