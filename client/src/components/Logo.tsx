import { cn } from '@/lib/utils'

/**
 * Print Hub logo. `onDark` (default) uses the white-letter version for dark backgrounds;
 * set onDark={false} on light backgrounds. Files: client/public/images/logo*.png
 */
export function Logo({ className, onDark = true }: { className?: string; onDark?: boolean }) {
  return (
    <img
      src={onDark ? '/images/logo-light.png' : '/images/logo.png'}
      alt="Print Hub Printing Services"
      width={640}
      height={436}
      className={cn('h-14 w-auto', className)}
    />
  )
}
