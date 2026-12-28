import { Reveal } from '@/components/Reveal'
import { CmykRule } from '@/components/services/CmykRule'
import { aboutPhoto } from '@/content/about'

/** Real photographs with white captions. No layered assets exist, so the only effect is a gentle zoom. */
const gallery = [
  { id: '1758183961426-88d64eb5f787', label: 'Offset printing' },
  { id: '1581079289196-67865ea83118', label: 'Colour matching' },
  { id: '1693031630369-bd429a57f115', label: 'Large format' },
  { id: '1456456496250-d5e7c0a9b44d', label: 'Screen printing' },
]

export function CraftGallery() {
  return (
    <section className="bg-[#f2ebe1] py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-[#101a31] md:text-4xl">Craft you can see</h2>
          <CmykRule className="mx-auto mt-3" />
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <Reveal as="li" key={g.label} delay={i * 90}>
              <figure className="group overflow-hidden rounded-[14px] border border-[#e2d8c9] bg-white shadow-[0_1px_3px_rgba(16,26,49,.06)] transition-all duration-300 hover:-translate-y-[3px] hover:border-[#c4a46c] hover:shadow-[0_14px_30px_-16px_rgba(16,26,49,.3)]">
                <div className="aspect-[4/5] overflow-hidden bg-[#f2ebe1]">
                  <img
                    src={aboutPhoto(g.id, 640, 800)}
                    alt={g.label}
                    width={640}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="p-3 text-sm font-bold text-[#101a31] sm:p-4 sm:text-base">
                  {g.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
