import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Clock, Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { InstagramIcon } from '@/components/InstagramIcon'
import { buttonVariants } from '@/components/ui/button-variants'
import { business, whatsappHref } from '@/content/business'
import { cn } from '@/lib/utils'

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

function Header() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn('text-sm transition-colors hover:text-brand', isActive ? 'text-brand' : 'text-paper/80')

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="container-page flex h-20 items-center gap-8">
        <Link to="/" aria-label={`${business.name} home`}>
          <Logo />
        </Link>
        <div className="ml-auto hidden items-center gap-8 md:flex">
          <nav className="flex gap-8">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <span className="h-6 w-px bg-white/15" aria-hidden />
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 text-sm text-paper/80 hover:text-brand"
          >
            <Phone className="size-4" /> {business.phoneDisplay}
          </a>
          <Link to="/quote" className={buttonVariants({ size: 'sm' })}>
            Get a quote
          </Link>
        </div>
        <button
          className="ml-auto text-paper md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <nav
          onClick={() => setOpen(false)}
          className="container-page flex flex-col gap-4 border-t border-white/10 py-4 md:hidden"
        >
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <a href={business.phoneHref} className="flex items-center gap-2 text-sm text-paper/80">
            <Phone className="size-4" /> {business.phoneDisplay}
          </a>
          <Link to="/quote" className={buttonVariants({ size: 'sm', className: 'self-start' })}>
            Get a quote
          </Link>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-paper/75">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="space-y-4 md:col-span-2">
          <Logo className="h-20" />
          <p className="max-w-sm text-sm">
            {business.legalName}: graphic design, printing, signage and branding for businesses and
            individuals across Abu Dhabi and the UAE.
          </p>
          {business.instagram && (
            <a
              href={business.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm hover:text-brand"
            >
              <InstagramIcon className="size-4" /> @printhubprintingservices
            </a>
          )}
        </div>
        <div className="space-y-3 text-sm">
          <h3 className="font-display text-base text-paper">Explore</h3>
          <ul className="space-y-2">
            {[...nav, { to: '/quote', label: 'Get a quote' }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <h3 className="font-display text-base text-paper">Visit or call</h3>
          <p className="flex gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
            <span>
              {business.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </span>
          </p>
          <p className="flex gap-2">
            <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
            <a href={business.phoneHref} className="hover:text-brand">
              {business.phoneDisplay}
            </a>
          </p>
          {business.email && (
            <p className="flex gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand" />
              <a href={`mailto:${business.email}`} className="hover:text-brand">
                {business.email}
              </a>
            </p>
          )}
          <p className="flex gap-2">
            <Clock className="mt-0.5 size-4 shrink-0 text-brand" />
            {business.hours}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col justify-between gap-2 py-5 text-xs sm:flex-row">
          <span>
            © {new Date().getFullYear()} {business.legalName}. All rights reserved.
          </span>
          <span>Abu Dhabi, UAE</span>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppButton() {
  const href = whatsappHref()
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="size-7" />
    </a>
  )
}

export function SiteLayout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
