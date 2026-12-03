import { type CSSProperties, type ElementType, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { useReveal } from '@/hooks/use-reveal'

/** Fades its content up when scrolled into view. `delay` (ms) staggers items in a row. */
export function Reveal({
  as = 'div',
  delay = 0,
  className,
  children,
}: {
  as?: 'div' | 'li' | 'article'
  delay?: number
  className?: string
  children: ReactNode
}) {
  const ref = useReveal<HTMLElement>()
  const Tag = as as ElementType
  const style: CSSProperties | undefined = delay ? { transitionDelay: `${delay}ms` } : undefined
  return (
    <Tag ref={ref} className={cn('reveal', className)} style={style}>
      {children}
    </Tag>
  )
}
