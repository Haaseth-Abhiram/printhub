import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { CmykRule } from '@/components/services/CmykRule'
import { buttonVariants } from '@/components/ui/button-variants'
import { imageUrl, type SiteImage } from '@/content/images'
import type { Service } from '@/lib/api'

const up = (delay: number) => ({ animationDelay: `${delay}ms` })

export function ServiceHeroSection({ service, photo }: { service: Service; photo?: SiteImage }) {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:px-10 lg:py-14">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="animate-fade-up flex flex-wrap items-center gap-1 text-sm text-[#68635d]"
          >
            <Link to="/" className="hover:text-[#101a31]">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <Link to="/services" className="hover:text-[#101a31]">
              Services
            </Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span aria-current="page" className="font-medium text-[#101a31]">
              {service.name}
            </span>
          </nav>
          <span className="sv-accent mt-6 block w-fit animate-fade-up" style={up(60)}>
            <CmykRule />
          </span>
          <h1
            className="animate-fade-up mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight text-[#101a31] sm:text-5xl lg:text-[clamp(2.6rem,4vw,4rem)]"
            style={up(120)}
          >
            {service.name}
          </h1>
          <p
            className="animate-fade-up mt-5 max-w-lg text-base leading-relaxed text-[#68635d] md:text-lg"
            style={up(240)}
          >
            {service.summary}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to={`/quote?service=${service.slug}`}
              className={`${buttonVariants({ size: 'lg' })} animate-fade-up bg-[#c4a46c] font-semibold text-[#101a31] hover:bg-[#c4a46c]/90`}
              style={up(340)}
            >
              Start my quote <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/services"
              className={`${buttonVariants({ variant: 'outline', size: 'lg' })} animate-fade-up border-[#101a31] font-semibold text-[#101a31]`}
              style={up(420)}
            >
              Explore all services
            </Link>
          </div>
        </div>
        {photo && (
          <div className="sv-reveal overflow-hidden rounded-[20px] shadow-[0_18px_44px_-24px_rgba(16,26,49,.35)] ring-1 ring-[#e2d8c9]">
            <img
              src={imageUrl(photo.src, 1200, 900)}
              alt={photo.alt}
              width={1200}
              height={900}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}
