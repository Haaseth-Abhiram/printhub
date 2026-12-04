const u = (id: string) => `https://images.unsplash.com/photo-${id}`

export interface GiftItem {
  name: string
  note: string
  image: string
}
export interface GiftCategory {
  id: string
  label: string
  items: GiftItem[]
}

/**
 * Gifting & packaging catalogue. Photos are stock placeholders (Unsplash, free to use):
 * replace `image` with Print Hub's own product photos (e.g. '/images/gifts/mug.jpg').
 */
export const giftCategories: GiftCategory[] = [
  {
    id: 'corporate',
    label: 'Corporate gifts',
    items: [
      {
        name: 'Corporate gift branding',
        note: 'Your logo on gifts people keep and talk about.',
        image: u('1512909006721-3d6018887383'),
      },
      {
        name: 'Luxury gift boxes',
        note: 'Rigid boxes with ribbon, foil and magnetic closure.',
        image: u('1607344645866-009c320b63e0'),
      },
      {
        name: 'Festive gift hampers',
        note: 'Ramadan, Eid, National Day and year-end hampers.',
        image: u('1513885535751-8b9238bd345a'),
      },
      {
        name: 'Gift wrapping & tags',
        note: 'Branded wrap, ribbons, seals and hand tags.',
        image: u('1549465220-1a8b9238cd48'),
      },
    ],
  },
  {
    id: 'apparel',
    label: 'Apparel & drinkware',
    items: [
      {
        name: 'T-shirt printing',
        note: 'DTF, screen print, heat transfer and embroidery.',
        image: u('1618354691373-d851c5c3a990'),
      },
      {
        name: 'Hoodies & polos',
        note: 'Team and staff uniforms with your branding.',
        image: u('1620799140408-edc6dcb6d633'),
      },
      {
        name: 'Mug printing',
        note: 'Sublimation mugs, full-wrap photo and logo prints.',
        image: u('1514228742587-6b1558fcca3d'),
      },
      {
        name: 'Water bottles',
        note: 'Engraved or printed bottles and tumblers.',
        image: u('1602143407151-7111542de6e8'),
      },
    ],
  },
  {
    id: 'gadgets',
    label: 'Electronic gadgets',
    items: [
      {
        name: 'Headphones & earbuds',
        note: 'Logo printed or laser-engraved on audio gear.',
        image: u('1505740420928-5e560c06d30e'),
      },
      {
        name: 'Smart watches & bands',
        note: 'Branded straps and watch faces for staff and clients.',
        image: u('1546868871-7041f2a55e12'),
      },
      {
        name: 'Computer accessories',
        note: 'Mice, mouse pads and keyboards with your logo.',
        image: u('1527814050087-3793815479db'),
      },
      {
        name: 'Phone accessories',
        note: 'Cases, chargers and power banks, UV printed.',
        image: u('1511707171634-5f897ff02aa9'),
      },
    ],
  },
  {
    id: 'packaging',
    label: 'Packaging',
    items: [
      {
        name: 'Paper gift boxes',
        note: 'Custom sizes with spot UV, foil and embossing.',
        image: u('1627384113743-6bd5a479fffd'),
      },
      {
        name: 'Perfume & cosmetic boxes',
        note: 'Premium cartons that lift your product.',
        image: u('1585386959984-a4155224a1ad'),
      },
      {
        name: 'Shopping & tote bags',
        note: 'Paper and cloth bags printed with your brand.',
        image: u('1544816155-12df9643f363'),
      },
    ],
  },
  {
    id: 'stationery',
    label: 'Stationery & pens',
    items: [
      {
        name: 'Pen printing',
        note: 'Metal and plastic pens, logo printed or engraved.',
        image: u('1585336261022-680e295ce3fe'),
      },
      {
        name: 'Notebooks & diaries',
        note: 'Branded journals with custom covers.',
        image: u('1517842645767-c639042777db'),
      },
      {
        name: 'Calendars & planners',
        note: 'Desk and wall calendars for the new year.',
        image: u('1506784365847-bbad939e9335'),
      },
      {
        name: 'Office stationery',
        note: 'Letterheads, folders, envelopes and more.',
        image: u('1625225233840-695456021cde'),
      },
    ],
  },
]

export const techniques = [
  'Heat transfer',
  'Sublimation',
  'Screen printing',
  'UV printing',
  'Embroidery',
  'DTF printing',
  'Foil & embossing',
  'Digital & offset',
]
