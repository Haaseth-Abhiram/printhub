import { Eye, Target } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { mission, vision } from '@/content/about'

export function VisionMissionCards() {
  return (
    <section className="bg-[#f2ebe1] py-14 md:py-20">
      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-10">
        {[
          { icon: Eye, label: 'Our vision', text: vision },
          { icon: Target, label: 'Our mission', text: mission },
        ].map(({ icon: Icon, label, text }, i) => (
          <Reveal key={label} delay={i * 130} className="h-full">
            <article className="h-full rounded-2xl border border-[#101a31]/20 bg-white p-8 transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_16px_34px_-18px_rgba(16,26,49,.3)] md:p-10">
              <span className="flex size-12 items-center justify-center rounded-xl bg-[#c4a46c] text-[#101a31]">
                <Icon className="size-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold text-[#101a31]">{label}</h3>
              <p className="mt-3 leading-relaxed text-[#68635d]">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
