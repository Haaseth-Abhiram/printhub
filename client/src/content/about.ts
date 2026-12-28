/** Draft wording: confirm or replace with the client's own vision and mission before launch. */
export const vision =
  "To be Abu Dhabi's most trusted printing and branding partner, known for quality, speed and creativity that help every business stand out."

export const mission =
  'To deliver high-quality design, printing and branding at fair prices and on time, combining skilled people, modern equipment and personal service from the first idea to the finished product.'

/** Stock photo helper for the About page (existing Unsplash images; replace with Print Hub's own photos). */
export const aboutPhoto = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}&h=${h}`
