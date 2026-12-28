import { CheckCircle2, Phone } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { CmykRule } from '@/components/services/CmykRule'
import { aboutPhoto } from '@/content/about'
import { business } from '@/content/business'

const points = [
  'Designers and print team working side by side',
  'Digital, offset and large format printing',
  'Corporate gifts, apparel and signage with your logo',
  'Proofs approved by you before anything is printed',
]

export function WhoWeAre() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <Reveal>
          <CmykRule />
          <h2 className="mt-3 text-3xl font-extrabold text-[#101a31] md:text-4xl">
            Designers and printers working side by side.
          </h2>
          <div className="mt-5 space-y-4 leading-relaxed text-[#68635d]">
            <p>
              Print Hub brings design, printing and branding together under one roof. Our designers
              and print team work side by side, so your artwork is ready for press the first time
              and your finished prints match what you approved.
            </p>
            <p>
              We serve shops, restaurants, offices, schools, event organisers and individuals, with
              everything from instant document printing to signage, displays and complete vehicle
              branding.
            </p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm font-medium text-[#101a31]">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#23875C]" />
                {p}
              </li>
            ))}
          </ul>
          <a
            href={business.phoneHref}
            className="mt-8 inline-flex items-center gap-3 font-semibold text-[#101a31]"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-[#c4a46c]">
              <Phone className="size-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-medium tracking-widest text-[#68635d] uppercase">
                Call us
              </span>
              {business.phoneDisplay}
            </span>
          </a>
        </Reveal>
        <Reveal delay={120} className="grid grid-cols-5 gap-4">
          <img
            src={aboutPhoto('1581508512961-0e3b9524db40', 700, 900)}
            alt="Printing press in a bright workshop"
            width={700}
            height={900}
            loading="lazy"
            className="col-span-3 h-full min-h-72 w-full rounded-2xl object-cover shadow-[0_14px_34px_-18px_rgba(16,26,49,.35)] ring-1 ring-[#e2d8c9]"
          />
          <img
            src={aboutPhoto('1561070791-2526d30994b5', 500, 900)}
            alt="Colour swatches and printed samples"
            width={500}
            height={900}
            loading="lazy"
            className="col-span-2 h-full w-full rounded-2xl object-cover shadow-[0_14px_34px_-18px_rgba(16,26,49,.35)] ring-1 ring-[#e2d8c9]"
          />
        </Reveal>
      </div>
    </section>
  )
}
