import { PageHero, SectionHeading } from '@/components/sections'
import { VisitUsCta } from '@/components/cta'
import { VisionMission } from '@/components/VisionMission'
import { business } from '@/content/business'
import { images, imageUrl } from '@/content/images'

const values = [
  {
    title: 'Craft',
    text: 'We care about the details: colour, paper, cut and finish. Every job is checked before it leaves the shop.',
  },
  {
    title: 'Honest pricing',
    text: 'Clear quotes with no surprises, and advice on the most cost-effective way to print what you need.',
  },
  {
    title: 'Reliability',
    text: 'We agree a date and we keep it. When you are launching, opening or exhibiting, timing matters.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={images.aboutHero}
        eyebrow="About us"
        title="Your one-stop print shop in Abu Dhabi"
      >
        {business.legalName} helps businesses and individuals look their best on paper, fabric,
        acrylic, wood and vehicles.
      </PageHero>
      <section className="container-page grid gap-12 py-20 md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Who we are"
            title="Designers and printers working side by side"
          />
          <img
            src={imageUrl(images.aboutStudio.src, 900, 600)}
            alt={images.aboutStudio.alt}
            loading="lazy"
            className="aspect-[3/2] w-full rounded-xl object-cover shadow-lg"
          />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink/85">
          <p>
            Print Hub brings design, printing and branding together under one roof. Our designers
            and print team work side by side, so your artwork is ready for press the first time and
            your finished prints match what you approved.
          </p>
          <p>
            We serve shops, restaurants, offices, schools, event organisers and individuals, with
            everything from instant document printing to signage, displays and complete vehicle
            branding.
          </p>
          <p>
            Visit us on {business.addressLines[0]}, or call {business.phoneDisplay}.
          </p>
        </div>
      </section>
      <VisionMission />
      <section className="bg-paper py-20">
        <div className="container-page">
          <SectionHeading eyebrow="What we stand for" title="How we work" center />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-lg border bg-white p-8">
                <h3 className="text-2xl font-semibold text-brand-deep">{v.title}</h3>
                <p className="mt-3 text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <VisitUsCta />
    </>
  )
}
