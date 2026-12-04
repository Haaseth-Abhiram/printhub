import { Link } from 'react-router-dom'
import { ArrowRight, Home } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button-variants'

export default function NotFoundPage() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl rounded-2xl border bg-white p-10 text-center shadow-xl md:p-14">
          <p className="font-display text-8xl font-extrabold text-brand">404</p>
          <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
          <span aria-hidden className="mx-auto mt-5 block h-[3px] w-12 rounded-full bg-brand" />
          <p className="mt-5 text-muted-foreground">
            The page you are looking for does not exist or has moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className={buttonVariants({
                variant: 'dark',
                size: 'lg',
                className: 'rounded-full px-8',
              })}
            >
              <Home className="size-4 text-brand" /> Back to home
            </Link>
            <Link
              to="/services"
              className={buttonVariants({
                variant: 'outline',
                size: 'lg',
                className: 'rounded-full px-8',
              })}
            >
              Our services <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
