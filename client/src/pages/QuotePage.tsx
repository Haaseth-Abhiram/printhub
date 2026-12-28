import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { QuoteAside } from '@/components/quote/Aside'
import { QuoteForm } from '@/components/quote/QuoteForm'
import { CmykRule } from '@/components/services/CmykRule'
import { images, imageUrl } from '@/content/images'

const up = (delay: number) => ({ animationDelay: `${delay}ms` })

export default function QuotePage() {
  return (
    <>
      <section className="bg-[#FBF9F5]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:px-10 lg:py-12">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="animate-fade-up flex items-center gap-1 text-sm text-[#68635d]"
            >
              <Link to="/" className="hover:text-[#101a31]">
                Home
              </Link>
              <ChevronRight className="size-3.5" aria-hidden />
              <span aria-current="page" className="font-medium text-[#101a31]">
                Request a quote
              </span>
            </nav>
            <h1
              className="animate-fade-up mt-5 text-4xl leading-[1.07] font-extrabold tracking-tight text-[#101a31] sm:text-5xl lg:text-[clamp(2.4rem,3.8vw,3.8rem)]"
              style={up(60)}
            >
              Tell us about your print job.
            </h1>
            <span className="sv-accent mt-5 block w-fit">
              <CmykRule />
            </span>
            <p
              className="animate-fade-up mt-5 max-w-md text-base leading-relaxed text-[#68635d] md:text-lg"
              style={up(180)}
            >
              Fill in what you know; we&rsquo;ll follow up on the rest. Attach your artwork if you
              have it.
            </p>
          </div>
          <div className="sv-reveal overflow-hidden rounded-[20px] shadow-[0_18px_44px_-24px_rgba(16,26,49,.35)] ring-1 ring-[#e2d8c9]">
            <img
              src={imageUrl(images.aboutStudio.src, 1200, 800)}
              alt={images.aboutStudio.alt}
              width={1200}
              height={800}
              fetchPriority="high"
              className="aspect-[3/2] max-h-[380px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f2ebe1] py-10 md:py-14">
        <div className="mx-auto grid max-w-[1440px] items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:gap-10 lg:px-10">
          <QuoteForm />
          <QuoteAside />
        </div>
      </section>
    </>
  )
}
