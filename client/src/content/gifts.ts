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

/** Gifting & packaging catalogue. Images are cropped from Print Hub's product sheets in `public/images/gifts`. */
export const giftCategories: GiftCategory[] = [
  {
    id: 'corporate',
    label: 'Corporate gifts',
    items: [
      {
        name: 'Corporate gift branding',
        note: 'Your logo on gifts people keep and talk about.',
        image: '/images/gifts/corporate-gift-branding.webp',
      },
      {
        name: 'Luxury gift boxes',
        note: 'Rigid boxes with ribbon, foil and magnetic closure.',
        image: '/images/gifts/luxury-gift-boxes.webp',
      },
      {
        name: 'Festive gift hampers',
        note: 'Ramadan, Eid, National Day and year-end hampers.',
        image: '/images/gifts/festive-gift-hampers.webp',
      },
      {
        name: 'Gift wrapping & tags',
        note: 'Branded wrap, ribbons, seals and hand tags.',
        image: '/images/gifts/gift-wrapping-tags.webp',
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
        image: '/images/gifts/t-shirt-printing.webp',
      },
      {
        name: 'Hoodies & polos',
        note: 'Team and staff uniforms with your branding.',
        image: '/images/gifts/hoodies-polos.webp',
      },
      {
        name: 'Mug printing',
        note: 'Sublimation mugs, full-wrap photo and logo prints.',
        image: '/images/gifts/mug-printing.webp',
      },
      {
        name: 'Water bottles',
        note: 'Engraved or printed bottles and tumblers.',
        image: '/images/gifts/water-bottles.webp',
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
        image: '/images/gifts/headphones-earbuds.webp',
      },
      {
        name: 'Smart watches & bands',
        note: 'Branded straps and watch faces for staff and clients.',
        image: '/images/gifts/smart-watches-bands.webp',
      },
      {
        name: 'Computer accessories',
        note: 'Mice, mouse pads and keyboards with your logo.',
        image: '/images/gifts/computer-accessories.webp',
      },
      {
        name: 'Phone accessories',
        note: 'Cases, chargers and power banks, UV printed.',
        image: '/images/gifts/phone-accessories.webp',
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
        image: '/images/gifts/paper-gift-boxes.webp',
      },
      {
        name: 'Perfume & cosmetic boxes',
        note: 'Premium cartons that lift your product.',
        image: '/images/gifts/perfume-cosmetic-boxes.webp',
      },
      {
        name: 'Shopping & tote bags',
        note: 'Paper and cloth bags printed with your brand.',
        image: '/images/gifts/shopping-tote-bags.webp',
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
        image: '/images/gifts/pen-printing.webp',
      },
      {
        name: 'Notebooks & diaries',
        note: 'Branded journals with custom covers.',
        image: '/images/gifts/notebooks-diaries.webp',
      },
      {
        name: 'Calendars & planners',
        note: 'Desk and wall calendars for the new year.',
        image: '/images/gifts/calendars-planners.webp',
      },
      {
        name: 'Office stationery',
        note: 'Letterheads, folders, envelopes and more.',
        image: '/images/gifts/office-stationery.webp',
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
