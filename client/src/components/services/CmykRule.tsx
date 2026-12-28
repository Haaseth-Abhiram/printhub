import { cn } from '@/lib/utils'

/** The small cyan / magenta / yellow accent used under headings. */
export function CmykRule({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('flex w-fit gap-1', className)}>
      <i className="h-1 w-5 rounded-full bg-[#00A9E0]" />
      <i className="h-1 w-5 rounded-full bg-[#EC008C]" />
      <i className="h-1 w-5 rounded-full bg-[#FFD200]" />
    </span>
  )
}
