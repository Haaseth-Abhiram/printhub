import { cn } from '@/lib/utils'

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=800&h=800`

type Tile = {
  label: string
  id: string
  alt: string
  /** Logo print placement, in % of the tile. Omit for an unbranded item. */
  logo?: { x: number; y: number; w: number; light?: boolean; blend?: boolean; rot?: number }
}

const tiles: Tile[] = [
  {
    label: 'T-shirts & hoodies',
    id: '1620799140408-edc6dcb6d633',
    alt: 'Plain white sweatshirt',
    logo: { x: 47, y: 40, w: 21, blend: true },
  },
  {
    label: 'Mugs',
    id: '1514228742587-6b1558fcca3d',
    alt: 'Plain white ceramic mug',
    logo: { x: 25, y: 63, w: 12, blend: true, rot: -4 },
  },
  {
    label: 'Bottles',
    id: '1602143407151-7111542de6e8',
    alt: 'Matte green water bottle',
    logo: { x: 50, y: 55, w: 19, light: true },
  },
  {
    label: 'Diaries',
    id: '1531346878377-a5be20888e57',
    alt: 'Blank spiral notebook',
    logo: { x: 47, y: 46, w: 30, blend: true },
  },
  { label: 'Pens', id: '1585336261022-680e295ce3fe', alt: 'Metal pen on a teal surface' },
]

/** Real product photos with the Print Hub logo printed on them, as a clean 3 x 2 grid. */
export function MerchShowcase({ className, active }: { className?: string; active: boolean }) {
  return (
    <div className={cn('grid grid-cols-3 gap-3 lg:gap-4', className)}>
      {tiles.map((t, n) => (
        <figure
          key={t.label}
          className={cn(
            'group relative isolate aspect-square overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-brand/40 transition duration-700 ease-out hover:z-10 hover:scale-[1.04] hover:ring-2 hover:ring-brand',
            active ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
          )}
          style={{ transitionDelay: active ? `${300 + n * 120}ms` : '0ms' }}
        >
          <img
            src={photo(t.id)}
            alt={t.alt}
            loading="lazy"
            className="size-full object-cover transition duration-700 group-hover:scale-105"
          />
          {t.logo && (
            <img
              src={t.logo.light ? '/images/logo-light.png' : '/images/logo.png'}
              alt=""
              aria-hidden
              className="pointer-events-none absolute h-auto"
              style={{
                left: `${t.logo.x}%`,
                top: `${t.logo.y}%`,
                width: `${t.logo.w}%`,
                transform: `translate(-50%, -50%) rotate(${t.logo.rot ?? 0}deg)`,
                mixBlendMode: t.logo.blend ? 'multiply' : 'normal',
                opacity: t.logo.blend ? 0.92 : 0.88,
                filter: 'blur(0.25px)',
              }}
            />
          )}
          <figcaption className="absolute bottom-2 left-2 rounded-full bg-ink/80 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.15em] text-paper uppercase backdrop-blur sm:text-xs">
            {t.label}
          </figcaption>
        </figure>
      ))}
      <figure
        className={cn(
          'relative flex aspect-square flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2a2a7a] to-ink p-4 text-center shadow-2xl ring-1 ring-brand/60 transition duration-700 ease-out',
          active ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
        )}
        style={{ transitionDelay: active ? '900ms' : '0ms' }}
      >
        <img src="/images/logo-light.png" alt="Print Hub" className="w-1/2" />
        <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-brand uppercase sm:text-xs">
          Your logo, printed right
        </p>
      </figure>
    </div>
  )
}
