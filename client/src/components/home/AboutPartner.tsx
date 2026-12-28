import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { buttonVariants } from '@/components/ui/button-variants'
import { business } from '@/content/business'
import { media } from '@/content/media'
import { LoopVideo } from './LoopVideo'

export function AboutPartner() {
  return (
    <section className="bg-white pb-14 md:pb-20">
      <div className="home-container grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <Reveal>
          <div className="ph-wipe-in relative overflow-hidden rounded-2xl border border-border shadow-[0_18px_40px_-24px_rgba(16,27,48,.4)]">
            {media.operator ? (
              <LoopVideo
                src="/videos/operator"
                poster="/images/home/operator.webp"
                alt="Print Hub operator inspecting a freshly printed sheet at the press"
                width={1032}
                height={462}
                className="aspect-[2.6/1] w-full"
              />
            ) : (
              <img
                src="/images/home/operator.webp"
                alt="Print Hub operator inspecting a freshly printed sheet at the press"
                width={1032}
                height={462}
                loading="lazy"
                decoding="async"
                className="aspect-[2.6/1] w-full object-cover object-top"
              />
            )}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="text-xs font-bold tracking-[0.3em] text-navy uppercase">About Print Hub</p>
          <h2 className="mt-3 text-3xl leading-tight font-extrabold text-navy md:text-4xl">
            Your printing partner in Abu Dhabi.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            {business.legalName} is a print shop in Al Danah, Abu Dhabi. We design, print and finish
            everything a business needs to look professional, from a single business card to branded
            gifts and shop signage. One team from artwork to finished print, with proofs approved by
            you before anything is printed.
          </p>
          <Link
            to="/about"
            className={buttonVariants({
              size: 'lg',
              className: 'ph-arrow-btn mt-7 rounded-lg px-7 font-semibold text-navy',
            })}
          >
            Learn more about us <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
