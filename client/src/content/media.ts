/**
 * Optional video assets. Everything is static (poster photo) until the files exist.
 * To enable a clip: put `<name>.webm` and `<name>.mp4` in client/public/videos/ and set it to true.
 * Keep each clip short (3 to 6 s), muted, seamless loop, 1280 px wide or less, under ~1.5 MB.
 *
 *   hero.webm / hero.mp4               printer feeding a printed sheet (same framing as printer-base.webp)
 *   operator.webm / operator.mp4       operator inspecting and collecting a print (About section)
 *   cards/gifts, cards/digital, cards/signage, cards/design, cards/apparel, cards/stationery
 */
export const media = {
  hero: false,
  operator: false,
  cards: {
    gifts: false,
    digital: false,
    signage: false,
    design: false,
    apparel: false,
    stationery: false,
  },
} as const
