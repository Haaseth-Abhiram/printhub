import type { ReactNode } from 'react'

/** Centered section heading with a champagne gold underline that draws in on reveal. */
export function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="text-center text-3xl font-extrabold text-navy md:text-4xl">
      <span className="relative inline-block pb-2">
        {children}
        <span
          aria-hidden
          className="rule-draw ph-rule absolute bottom-0 left-1/2 -translate-x-1/2 bg-brand"
        />
      </span>
    </h2>
  )
}
