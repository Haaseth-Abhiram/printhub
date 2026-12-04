import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BrandGlow } from '@/components/sections'
import { buttonVariants } from '@/components/ui/button-variants'
import { business, whatsappHref } from '@/content/business'

/** Home: orange band with quote + call. */
export function QuoteBandCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0e0e33] via-ink-soft to-[#0e0e33] text-paper">
      <BrandGlow />
      <div className="container-page relative flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">Have a print job in mind?</h2>
          <p className="mt-2 text-paper/85">
            Send us the details and your artwork. We reply with a price, usually the same day.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/quote" className={buttonVariants({ size: 'lg' })}>
            Request a quote
          </Link>
          <a
            href={business.phoneHref}
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            <Phone className="size-4" /> {business.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}

/** Services list: dark, advice-led, for visitors who are not sure what they need. */
export function ServiceAdviceCta() {
  const whatsapp = whatsappHref('Hello Print Hub, I need advice on a print job.')
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <BrandGlow />
      <div className="container-page relative py-20 text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold md:text-4xl">
          Not sure which service you need?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-paper/75">
          Tell us what you want to achieve. We will recommend the right material, size and finish
          for your budget, then send you a price.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/quote" className={buttonVariants({ size: 'lg' })}>
            Describe your project <ArrowRight className="size-4" />
          </Link>
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: 'outline', size: 'lg' })}
            >
              <MessageCircle className="size-4" /> Ask on WhatsApp
            </a>
          ) : (
            <a
              href={business.phoneHref}
              className={buttonVariants({ variant: 'outline', size: 'lg' })}
            >
              <Phone className="size-4" /> Talk to us: {business.phoneDisplay}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

/** Service detail: split panel naming the service, with a 3-step summary and a pre-filled quote link. */
export function ServiceOrderCta({ slug, name }: { slug: string; name: string }) {
  const steps = ['Send your details & artwork', 'Get your price & proof', 'We print, you collect']
  return (
    <section className="container-page py-20">
      <div className="grid overflow-hidden rounded-xl border md:grid-cols-[1.4fr_1fr]">
        <div className="bg-white p-8 md:p-12">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-brand-deep uppercase">
            Order {name}
          </p>
          <h2 className="text-3xl font-semibold">Ready to get started?</h2>
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-paper font-display text-brand-deep">
                  {i + 1}
                </span>
                <span className="font-medium">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col justify-center gap-4 bg-brand p-8 text-ink md:p-12">
          <p className="font-display text-2xl font-semibold">
            Get your price for {name.toLowerCase()}
          </p>
          <p className="text-sm text-ink/75">Takes two minutes. No obligation.</p>
          <Link
            to={`/quote?service=${slug}`}
            className={buttonVariants({ variant: 'dark', size: 'lg', className: 'self-start' })}
          >
            Start my quote <ArrowRight className="size-4" />
          </Link>
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
          >
            <Phone className="size-4" /> or call {business.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}

/** About: warm, personal invitation to visit the shop or start a project. */
export function VisitUsCta() {
  return (
    <section className="bg-white">
      <div className="container-page grid items-center gap-10 py-20 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-display text-3xl leading-snug font-semibold md:text-4xl">
            “Bring us your idea, and we will bring it to print.”
          </p>
          <p className="mt-4 text-muted-foreground">
            Drop by the shop to see samples and talk it through with our team, or start your quote
            online.
          </p>
        </div>
        <div className="space-y-4 rounded-lg border bg-paper p-6">
          <p className="flex gap-3 text-sm">
            <MapPin className="mt-0.5 size-5 shrink-0 text-brand-deep" />
            <span>
              {business.addressLines[0]}
              <span className="block text-muted-foreground">{business.hours}</span>
            </span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/quote" className={buttonVariants({ variant: 'dark' })}>
              Start a project
            </Link>
            <a
              href={business.mapLink}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: 'outline' })}
            >
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
