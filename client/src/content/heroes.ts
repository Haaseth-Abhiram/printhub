import type { HeroImage } from '@/components/HeroCarousel'

const file = (name: string) => `/images/heroes/${name}.webp`

/**
 * Hero artwork per page, in display order. Add a file here once it exists in public/images/heroes/
 * (services-01..03, gifting-01..03, about-01..03, contact-01..03). An empty list shows the vector
 * fallback; one image shows a still hero; two or three give the cinematic carousel.
 * The artwork is illustrative, not photographs of the real Print Hub team, shop or office.
 */
export const heroes: Record<'services' | 'gifting' | 'about' | 'contact', HeroImage[]> = {
  services: [],
  gifting: [
    {
      src: file('gifting-01'),
      alt: 'Illustration of a navy and gold corporate gift set with a tote bag and ribbon',
    },
    {
      src: file('gifting-02'),
      alt: 'Illustration of branded bottles, mugs, tote bags and apparel on stone steps',
    },
  ],
  about: [
    {
      src: file('about-02'),
      alt: 'Illustration of a craftsman inspecting embossed gold-foil stationery',
    },
  ],
  contact: [
    {
      src: file('contact-02'),
      alt: 'Illustration of a consultation table with fabric swatches, a catalogue and coffee',
    },
    {
      src: file('contact-03'),
      alt: 'Illustration of stationery and a notebook beside an arch overlooking Abu Dhabi',
    },
  ],
}
