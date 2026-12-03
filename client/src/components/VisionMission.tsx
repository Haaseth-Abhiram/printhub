import { Eye, Target } from 'lucide-react'
import { BrandGlow } from '@/components/sections'
import { Reveal } from '@/components/Reveal'
import { mission, vision } from '@/content/about'

const items = [
  { icon: Eye, label: 'Our vision', text: vision },
  { icon: Target, label: 'Our mission', text: mission },
]

export function VisionMission() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-paper md:py-24">
      <BrandGlow />
      <div className="container-page relative grid gap-6 md:grid-cols-2">
        {items.map(({ icon: Icon, label, text }, i) => (
          <Reveal
            as="article"
            key={label}
            delay={i * 150}
            className="rounded-xl border border-white/10 bg-white/5 p-8 backdrop-blur md:p-10"
          >
            <span className="mb-6 flex size-14 items-center justify-center rounded-full border border-brand/40 text-brand">
              <Icon className="size-6" />
            </span>
            <h2 className="text-3xl font-semibold text-brand">{label}</h2>
            <p className="mt-4 text-lg leading-relaxed text-paper/85">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
