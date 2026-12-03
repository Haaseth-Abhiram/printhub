/**
 * Site photography. Free Unsplash photos (Unsplash License: free for commercial use, no
 * attribution required), loaded from Unsplash's CDN. Swap any entry for Print Hub's own
 * photos later: put the file in client/public/images/ and use '/images/name.jpg' instead.
 */
export interface SiteImage {
  src: string
  alt: string
}

const unsplash = (id: string, alt: string): SiteImage => ({
  src: `https://images.unsplash.com/photo-${id}`,
  alt,
})

/** Builds a sized, cropped URL. Local images (starting with '/') are returned unchanged. */
export function imageUrl(src: string, width: number, height?: number) {
  if (!src.startsWith('https://images.unsplash.com/')) return src
  const size = height ? `&h=${height}` : ''
  return `${src}?auto=format&fit=crop&q=75&w=${width}${size}`
}

export const images = {
  homeHero: unsplash('1758183961426-88d64eb5f787', 'Printing press with colourful ink rollers'),
  servicesHero: unsplash('1693031630369-bd429a57f115', 'Large format printer printing a banner'),
  aboutHero: unsplash('1581079289196-67865ea83118', 'Fan of colour swatches'),
  aboutStudio: unsplash('1561070791-2526d30994b5', 'Colour guide and printed samples on a desk'),
  contactHero: unsplash('1628891439478-c613e85af7d6', 'Hand holding a black business card'),
  quoteHero: unsplash('1503694978374-8a2fa686963a', 'Printed sheets running through a press'),
  whyUs: unsplash('1581508512961-0e3b9524db40', 'Printing press in a bright workshop'),
}

/** One photo per service, keyed by the service slug from the API. */
export const serviceImages: Record<string, SiteImage> = {
  'graphic-design': unsplash('1611241893603-3c359704e0ee', 'Designer drawing on a tablet'),
  'offset-printing': unsplash('1503694978374-8a2fa686963a', 'Offset press printing sheets'),
  'digital-printing': unsplash('1706895040634-62055892cbbb', 'Digital printer close-up'),
  signage: unsplash('1472851294608-062f824d29cc', 'Open sign hanging in a shop window'),
  'acrylic-displays': unsplash('1794941206666-e386e4d8e8f1', 'Products in a clear display counter'),
  'wooden-displays': unsplash('1792683422354-7a3779a6f1b8', 'Watch on a wooden display stand'),
  'fabric-printing': unsplash('1456456496250-d5e7c0a9b44d', 'Screen printing frame for fabric'),
  'vehicle-branding': unsplash(
    '1587813369290-091c9d432daf',
    'Fleet of white vans ready for branding',
  ),
  'corporate-gifts': unsplash('1760602672748-6a570286ce73', 'Opening a branded gift box'),
  events: unsplash('1505373877841-8d25f7d46678', 'Presenter on stage at an event'),
}
