import { cn } from '@/lib/utils'

/**
 * Hero artwork built from real vectors and CSS (no photo frame): an Arabic eight-point lattice and a
 * line-art Abu Dhabi skyline that fade into the ivory page, with gold-foil stationery and a gift box
 * standing on the skyline. Swap in a photographed composition later by replacing this component.
 */
export function HeroArt({ className, animate }: { className?: string; animate: boolean }) {
  return (
    <div
      aria-hidden
      className={cn('relative mx-auto aspect-[5/4] w-full max-w-[44rem] select-none', className)}
    >
      {/* geometric lattice, masked so it dissolves into the page */}
      <div
        className={cn(
          'geo absolute inset-0 opacity-[0.22] [mask-image:radial-gradient(ellipse_at_60%_45%,#000_20%,transparent_70%)]',
          animate && 'animate-fade-in [animation-delay:500ms]',
        )}
      />
      {/* warm glow behind the products */}
      <div className="absolute inset-x-[8%] top-[10%] bottom-[12%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(229,220,208,.9),transparent)]" />

      {/* table surface the products stand on */}
      <div className="absolute inset-x-0 bottom-[10%] h-[12%] border-t border-brand/60 bg-gradient-to-b from-stone/80 to-transparent" />

      {/* skyline */}
      <svg
        viewBox="0 0 500 160"
        className={cn(
          'absolute inset-x-0 bottom-[22%] w-full text-navy',
          animate && 'animate-fade-up [animation-delay:300ms]',
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.5"
      >
        <path d="M0 150H500" opacity=".6" />
        {/* Grand Mosque domes */}
        <path d="M10 150V118h70v32M17 118c0-14 11-22 28-22s28 8 28 22M45 96V84M42 84h6" />
        <path d="M82 150v-40M82 110c0-7 5-11 11-11s11 4 11 11v40" />
        {/* Etihad-style slanted towers */}
        <path d="M130 150L146 40l14 6-6 104M160 150l8-96 14 4-12 92M190 150l-6-72 12-6 10 78" />
        {/* tall glass towers */}
        <path d="M226 150V58l16-8v100M242 150V30l14-14v134M256 150V70h18v80" />
        {/* leaning Capital Gate */}
        <path d="M300 150l12-100 20-8 6 12-8 96M312 50l20-8M308 80l22-8M304 110l24-8" />
        <path d="M352 150V92h16v58M368 150V64l14-6v92M382 150V104h20v46M410 150V84h14v66M440 150V110h26v40" />
      </svg>

      {/* gift box (navy, gold ribbon) */}
      <div
        className={cn(
          'absolute bottom-[14%] left-[12%] h-[27%] w-[28%]',
          animate && 'animate-fade-up [animation-delay:500ms]',
        )}
      >
        <div className="absolute inset-x-0 top-[22%] bottom-0 rounded-[3px] bg-[linear-gradient(135deg,#1b2744,#101a31)] shadow-[0_18px_30px_-14px_rgba(16,26,49,.55)]" />
        <div className="absolute inset-x-[-3%] top-0 h-[26%] rounded-[3px] bg-[linear-gradient(135deg,#202e50,#131f3a)] shadow-[0_6px_12px_-6px_rgba(16,26,49,.5)]" />
        <div className="absolute inset-y-0 left-1/2 w-[11%] -translate-x-1/2 bg-[linear-gradient(90deg,#a98648,#e3cc9d,#a98648)]" />
      </div>

      {/* business cards, gold-foil stamped */}
      <FoilCard
        animate={animate}
        className="right-[10%] bottom-[19%] w-[36%] rotate-[-7deg] bg-navy"
        delay={650}
      />
      <FoilCard
        animate={animate}
        className="right-[22%] bottom-[14%] w-[36%] rotate-[5deg] border border-stone bg-card"
        light
        delay={800}
      />
    </div>
  )
}

function FoilCard({
  className,
  light,
  animate,
  delay,
}: {
  className: string
  light?: boolean
  animate: boolean
  delay: number
}) {
  return (
    <div
      className={cn(
        'absolute aspect-[1.75] overflow-hidden rounded-[4px] shadow-[0_16px_26px_-14px_rgba(16,26,49,.5)]',
        animate && 'animate-fade-up',
        className,
      )}
      style={animate ? { animationDelay: `${delay}ms` } : undefined}
    >
      {/* eight-point star emblem, foil gradient */}
      <svg viewBox="0 0 100 57" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={`foil-${light ? 'l' : 'd'}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#a98648" />
            <stop offset=".45" stopColor="#ecd9a8" />
            <stop offset="1" stopColor="#b48f50" />
          </linearGradient>
        </defs>
        <g
          fill="none"
          stroke={`url(#foil-${light ? 'l' : 'd'})`}
          strokeWidth="1.2"
          transform="translate(30 28.5)"
        >
          <rect x="-10" y="-10" width="20" height="20" />
          <rect x="-10" y="-10" width="20" height="20" transform="rotate(45)" />
        </g>
        <path
          d="M58 24h28M58 30h20M58 36h24"
          stroke={light ? '#101a31' : `url(#foil-d)`}
          strokeWidth="1.3"
          opacity=".7"
        />
      </svg>
      {animate && <span className="foil-sweep" style={{ animationDelay: `${delay + 700}ms` }} />}
    </div>
  )
}
