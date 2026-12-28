import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'shine inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-brand text-ink hover:bg-brand/90 hover:shadow-[0_10px_30px_-6px_rgba(196,164,108,0.7)]',
        dark: 'bg-ink text-paper hover:bg-ink/90',
        outline: 'border border-current bg-transparent hover:bg-foreground/5',
        ghost: 'hover:bg-foreground/5',
        destructive: 'bg-destructive text-white hover:bg-destructive/90',
      },
      size: {
        default: 'h-10 px-5',
        sm: 'h-8 px-3',
        lg: 'h-12 px-7 text-base',
        icon: 'size-9',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)
