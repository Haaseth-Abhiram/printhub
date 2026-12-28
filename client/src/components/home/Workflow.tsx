import { useEffect, useState } from 'react'
import { Check, Lightbulb, Truck, Upload } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { useInView, prefersReducedMotion } from '@/hooks/use-motion'
import { cn } from '@/lib/utils'
import { SectionTitle } from './Section'

const stages = [
  {
    icon: Lightbulb,
    title: 'Tell us what you need',
    text: 'Request a quote online, call us, or visit the shop.',
  },
  {
    icon: Upload,
    title: 'Share your artwork',
    text: 'Upload your files, or let our designers create them.',
  },
  {
    icon: Check,
    title: 'Approve & print',
    text: 'You approve a proof; we print and finish it.',
  },
  {
    icon: Truck,
    title: 'Collect or delivery',
    text: 'Pick up in store or have it delivered.',
  },
]

/** Ball reaches stage i at i * STEP ms; whole loop is about 4 s with a short hold. */
const STEP = 950
const DONE_AT = 3 * STEP + 250
const LOOP = 4200

/** Illustrative process animation only. It does not reflect the status of any real order. */
export function Workflow() {
  const [ref, visible] = useInView<HTMLDivElement>('0px')
  const reduced = prefersReducedMotion()
  const [step, setStep] = useState(reduced ? 4 : -1)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (reduced || !visible) return
    const timers: number[] = []
    const play = () => {
      setRun((r) => r + 1)
      setStep(0)
      for (let i = 1; i < 4; i++) timers.push(window.setTimeout(() => setStep(i), i * STEP))
      timers.push(window.setTimeout(() => setStep(4), DONE_AT))
      timers.push(window.setTimeout(() => setStep(-1), LOOP - 350))
    }
    play()
    const loop = window.setInterval(play, LOOP)
    return () => {
      window.clearInterval(loop)
      timers.forEach(window.clearTimeout)
    }
  }, [visible, reduced])

  return (
    <section aria-labelledby="home-flow" className="bg-white pb-14 md:pb-16">
      <div className="home-container">
        <Reveal>
          <SectionTitle id="home-flow">From idea to finished print</SectionTitle>
        </Reveal>
        <Reveal delay={100}>
          <div
            ref={ref}
            className="relative mt-10 rounded-2xl border border-border bg-paper px-4 py-8 md:px-8 md:py-10"
          >
            <div
              aria-hidden
              className="absolute top-[3.4rem] bottom-[5rem] left-[2.75rem] w-[3px] rounded-full bg-brand/45 md:inset-x-[12.5%] md:top-[4.6rem] md:bottom-auto md:h-[3px] md:w-auto"
            >
              {step >= 0 && step < 4 && !reduced && (
                <span
                  key={run}
                  className="ph-ball absolute size-3.5 rounded-full bg-brand shadow-[0_0_0_3px_#fff,0_0_0_4px_#e8a400]"
                />
              )}
            </div>
            <ol className="relative grid gap-8 md:grid-cols-4 md:gap-4">
              {stages.map(({ icon: Icon, title, text }, i) => {
                const reached = step >= i
                const done = step > i || (i === 3 && step >= 4)
                return (
                  <li
                    key={title}
                    className="flex items-start gap-4 md:flex-col md:items-center md:text-center"
                  >
                    <div className="relative shrink-0">
                      <span
                        className={cn(
                          'flex size-[4.5rem] items-center justify-center rounded-full border-2 bg-white text-navy shadow-sm transition-all duration-300 md:size-[5rem]',
                          reached
                            ? 'scale-105 border-brand bg-brand/15 shadow-md'
                            : 'border-border',
                        )}
                      >
                        <Icon className="size-8" strokeWidth={1.8} />
                      </span>
                      <span
                        className={cn(
                          'absolute -top-2 -right-1 flex size-6 items-center justify-center rounded-full bg-[#22a35a] text-white shadow ring-2 ring-white transition-all duration-300',
                          done ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                        )}
                      >
                        <Check className="size-3.5" strokeWidth={3.5} />
                        <span className="sr-only">completed</span>
                      </span>
                    </div>
                    <div className="pt-1 md:pt-3">
                      <h3
                        className={cn(
                          'font-display text-base font-semibold transition-colors duration-300',
                          reached ? 'text-navy' : 'text-navy/80',
                        )}
                      >
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
