import { Headphones, Palette, ShieldCheck, Timer, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { CmykRule } from '@/components/services/CmykRule'

const values: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Palette,
    title: 'Craft',
    text: 'We care about the details: colour, paper, cut and finish. Every job is checked before it leaves the shop.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest pricing',
    text: 'Clear quotes with no surprises, and advice on the most cost-effective way to print what you need.',
  },
  {
    icon: Timer,
    title: 'Reliability',
    text: 'We agree a date and we keep it. When you are launching, opening or exhibiting, timing matters.',
  },
  {
    icon: Headphones,
    title: 'Personal service',
    text: 'You deal with the people doing the work. Call, message or walk in and we will talk it through.',
  },
]

export function Values() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-[#101a31] md:text-4xl">How we work</h2>
          <CmykRule className="mx-auto mt-3" />
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 90} className="h-full">
              <div className="h-full rounded-2xl border border-[#e2d8c9] bg-white p-6 transition-all duration-300 hover:-translate-y-[3px] hover:border-[#c4a46c] hover:shadow-[0_14px_30px_-18px_rgba(16,26,49,.3)]">
                <Icon className="size-8 text-[#101a31]" strokeWidth={1.6} />
                <span aria-hidden className="mt-4 block h-[3px] w-8 rounded-full bg-[#c4a46c]" />
                <h3 className="mt-3 text-lg font-bold text-[#101a31]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#68635d]">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
