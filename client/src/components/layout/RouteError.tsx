import { Link, useRouteError } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button-variants'
import { business } from '@/content/business'

export function RouteError() {
  const error = useRouteError()
  if (import.meta.env.DEV) console.error(error)
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper p-8 text-center text-ink">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="max-w-md text-muted-foreground">
        Please refresh the page. If it keeps happening, call us on {business.phoneDisplay}.
      </p>
      <Link to="/" reloadDocument className={buttonVariants({ variant: 'dark' })}>
        Back to home
      </Link>
    </div>
  )
}
