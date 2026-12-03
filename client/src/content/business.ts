/**
 * Every business detail shown on the site lives here. Check these with the client before launch.
 * Source: Instagram @printhubprintingservices and public map listings (Dec 2026).
 * Leave a value empty ('') to hide it on the site.
 */
export const business = {
  name: 'Print Hub',
  legalName: 'Print Hub Printing Services',
  tagline: 'Design, print & branding in Abu Dhabi',
  phoneDisplay: '02 666 5575',
  phoneHref: 'tel:+97126665575',
  /** WhatsApp number in international format without + or spaces, e.g. 971501234567. Unknown yet. */
  whatsapp: '',
  email: '',
  addressLines: ['Hamdan Al Hdar Street, Al Danah (Zone 1)', 'Abu Dhabi, United Arab Emirates'],
  hours: 'Every day, 9:00 am – 10:00 pm',
  instagram: 'https://www.instagram.com/printhubprintingservices/',
  mapEmbed:
    'https://maps.google.com/maps?q=Print%20Hub%20Printing%20Services%20Hamdan%20Al%20Hdar%20St%20Abu%20Dhabi&z=16&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Print+Hub+Printing+Services+Abu+Dhabi',
} as const

export const whatsappHref = (text = 'Hello Print Hub, I would like a quote.') =>
  business.whatsapp ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}` : ''
