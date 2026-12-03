import { Link } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button-variants'

export default function NotFoundPage() {
  return (
    <section className="container-page flex flex-col items-center py-32 text-center">
      <p className="font-display text-7xl text-brand">404</p>
      <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The page you are looking for does not exist.</p>
      <Link to="/" className={buttonVariants({ variant: 'dark', className: 'mt-8' })}>
        Back to home
      </Link>
    </section>
  )
}
