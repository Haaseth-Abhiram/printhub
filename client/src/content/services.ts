import type { Service } from '@/lib/api'

/** Offline copy of server/src/data/services.ts, shown when the API is unreachable (e.g. static hosting). Keep in sync. */
export const fallbackServices: Service[] = [
  {
    id: 1,
    slug: 'graphic-design',
    name: 'Graphic Design',
    icon: 'palette',
    summary: 'Logos, brand identities and print-ready artwork designed in-house.',
    description:
      'Our designers turn a rough idea into artwork that is ready for press: logos, full brand identities, menus, brochures and social media graphics, checked for bleed, colour and resolution before anything is printed.',
    features: [
      'Logo & brand identity',
      'Brochures & menus',
      'Packaging & labels',
      'Print-ready file checks',
    ],
  },
  {
    id: 2,
    slug: 'offset-printing',
    name: 'Offset Printing',
    icon: 'layers',
    summary: 'Sharp, consistent colour for large runs at the best unit price.',
    description:
      'For bulk orders, offset printing gives the lowest cost per piece and colour that stays the same from the first sheet to the last. Ideal for business cards, letterheads, brochures, catalogues and booklets.',
    features: [
      'Business cards',
      'Letterheads & envelopes',
      'Brochures & catalogues',
      'Booklets & reports',
    ],
  },
  {
    id: 3,
    slug: 'digital-printing',
    name: 'Digital & Instant Printing',
    icon: 'printer',
    summary: 'Fast short runs, documents and same-day jobs while you wait.',
    description:
      'Need it today? Digital printing handles short runs and personalised items quickly: flyers, postcards, certificates, documents, photocopies and scanning, with vivid colour and no minimum order.',
    features: [
      'Flyers & postcards',
      'Documents & photocopies',
      'Certificates & invitations',
      'Same-day service',
    ],
  },
  {
    id: 4,
    slug: 'signage',
    name: 'Signage & Large Format',
    icon: 'signpost',
    summary: 'Shop signs, banners, roll-ups and wall graphics that get noticed.',
    description:
      'Indoor and outdoor signage made for the UAE climate: storefront signs, flex banners, roll-up stands, window graphics, wall stickers and wayfinding signs, with installation available.',
    features: [
      'Shop front signs',
      'Flex banners & roll-ups',
      'Window & wall graphics',
      'Installation service',
    ],
  },
  {
    id: 5,
    slug: 'acrylic-displays',
    name: 'Acrylic Displays',
    icon: 'gem',
    summary: 'Custom-cut acrylic stands, holders, plaques and name plates.',
    description:
      'Clear, coloured or frosted acrylic cut and printed to your size: menu holders, brochure stands, product displays, awards, door signs and office name plates.',
    features: [
      'Menu & brochure holders',
      'Product display stands',
      'Awards & plaques',
      'Door & name plates',
    ],
  },
  {
    id: 6,
    slug: 'wooden-displays',
    name: 'Wooden Displays',
    icon: 'trees',
    summary: 'Natural wood signage, stands and engraved items with a premium feel.',
    description:
      'Wooden display stands, engraved signs and branded boxes that give products and events a warm, premium look. Suited to retail, cafés, exhibitions and gifting.',
    features: ['Engraved signs', 'Retail display stands', 'Branded boxes', 'Event décor pieces'],
  },
  {
    id: 7,
    slug: 'fabric-printing',
    name: 'Fabric & Apparel Printing',
    icon: 'shirt',
    summary: 'T-shirts, uniforms, tote bags and fabric banners printed to last.',
    description:
      'Durable prints on fabric for teams, events and promotions: T-shirts, uniforms, caps, tote bags, cushions and fabric backdrops, printed in full colour or a single logo.',
    features: ['T-shirts & uniforms', 'Caps & tote bags', 'Fabric backdrops', 'Bulk team orders'],
  },
  {
    id: 8,
    slug: 'vehicle-branding',
    name: 'Vehicle Branding',
    icon: 'truck',
    summary: 'Wraps, stickers and fleet graphics that turn vehicles into adverts.',
    description:
      'From a single door logo to a full wrap, we design, print and apply vehicle graphics for cars, vans, trucks and whole fleets, using vinyl rated for the local sun.',
    features: [
      'Full & partial wraps',
      'Door logos & stickers',
      'Fleet branding',
      'Professional application',
    ],
  },
  {
    id: 9,
    slug: 'corporate-gifts',
    name: 'Corporate Gifts',
    icon: 'gift',
    summary: 'Branded pens, mugs, diaries, bags and giveaways for every occasion.',
    description:
      'Promotional and corporate gift items printed or engraved with your logo for staff, clients, National Day, Ramadan and events: pens, mugs, notebooks, power banks, bags and gift sets.',
    features: [
      'Pens, mugs & diaries',
      'Gift sets',
      'Seasonal & National Day gifts',
      'Bulk pricing',
    ],
  },
  {
    id: 10,
    slug: 'events',
    name: 'Event Branding',
    icon: 'party-popper',
    summary: 'Backdrops, stage graphics, badges and everything printed for events.',
    description:
      'Complete printed branding for conferences, exhibitions, launches and private events: step-and-repeat backdrops, stage graphics, pop-up stands, ID badges, lanyards and table décor.',
    features: [
      'Backdrops & pop-up stands',
      'Stage graphics',
      'Badges & lanyards',
      'Exhibition booths',
    ],
  },
]
