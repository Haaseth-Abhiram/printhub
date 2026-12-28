import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Gift,
  Clock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react'
import { ScrollProgress } from '@/components/fx'
import { ServiceIcon } from '@/components/ServiceIcon'
import { useServices } from '@/hooks/use-services'
import { Logo } from '@/components/Logo'
import { InstagramIcon } from '@/components/InstagramIcon'
import { buttonVariants } from '@/components/ui/button-variants'
import { business, whatsappHref } from '@/content/business'
import { cn } from '@/lib/utils'

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/gifts', label: 'Gifting' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
const mobileNav = nav

/** Shop hours are 9:00 am to 10:00 pm daily (see business.hours). Evaluated in UAE time. */
function useOpenNow() {
  const [open, setOpen] = useState(true)
  useEffect(() => {
    const check = () => {
      const h = Number(
        new Intl.DateTimeFormat('en-GB', {
          hour: 'numeric',
          hour12: false,
          timeZone: 'Asia/Dubai',
        }).format(new Date()),
      )
      setOpen(h >= 9 && h < 22)
    }
    check()
    const id = window.setInterval(check, 60_000)
    return () => window.clearInterval(id)
  }, [])
  return open
}

function ServicesMenu() {
  const { data: services } = useServices()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const active = pathname.startsWith('/services')
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <Link
        to="/services"
        data-active={active}
        className="ph-nav-link flex items-center gap-1 px-3 py-2 text-[0.95rem] font-semibold text-navy transition-colors duration-200"
        aria-haspopup="true"
        aria-expanded={open}
      >
        Services <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} />
      </Link>
      <div
        className={cn(
          'absolute top-full left-1/2 z-50 w-[34rem] -translate-x-1/2 pt-3 transition-all duration-200',
          open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0',
        )}
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-white p-3 shadow-2xl">
          <ul className="grid grid-cols-2 gap-1">
            {services?.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink transition hover:bg-brand/10"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ink text-brand">
                    <ServiceIcon name={s.icon} className="size-4" />
                  </span>
                  <span className="font-medium">{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/gifts"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-sm font-medium text-paper hover:bg-ink-soft"
          >
            <span className="flex items-center gap-2">
              <Gift className="size-4 text-brand" /> Corporate gifts &amp; packaging catalogue
            </span>
            <ArrowRight className="size-4 text-brand" />
          </Link>
        </div>
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const pill = () =>
    'ph-nav-link px-3 py-2 text-[0.95rem] font-semibold text-navy transition-colors duration-200'

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 border-b bg-pearl transition-shadow duration-300',
          scrolled
            ? 'border-border shadow-[0_8px_24px_-12px_rgba(16,19,51,.35)]'
            : 'border-transparent shadow-[0_4px_14px_-10px_rgba(16,19,51,.25)]',
        )}
      >
        <div
          className={cn(
            'container-page flex items-center gap-6 transition-[height] duration-300',
            scrolled ? 'h-16' : 'h-20',
          )}
        >
          <Link to="/" aria-label={`${business.name} home`} className="shrink-0">
            <Logo onDark={false} className={cn('transition-all', scrolled ? 'h-11' : 'h-14')} />
          </Link>

          <nav aria-label="Main" className="mx-auto hidden items-center gap-1 md:flex">
            <NavLink to="/" end className={pill}>
              Home
            </NavLink>
            <ServicesMenu />
            <NavLink to="/gifts" className={pill}>
              Gifting
            </NavLink>
            <NavLink to="/about" className={pill}>
              About
            </NavLink>
            <NavLink to="/contact" className={pill}>
              Contact
            </NavLink>
          </nav>

          <div className="ml-auto hidden items-center gap-5 md:ml-0 md:flex">
            <a href={business.phoneHref} className="group hidden items-center gap-3 xl:flex">
              <span className="flex size-10 items-center justify-center rounded-full bg-ink text-brand transition group-hover:bg-brand group-hover:text-ink">
                <Phone className="size-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                  Call us
                </span>
                <span className="block text-sm font-semibold text-ink">
                  {business.phoneDisplay}
                </span>
              </span>
            </a>
            <Link
              to="/quote"
              className={buttonVariants({
                className:
                  'ph-arrow-btn h-11 rounded-full bg-navy px-6 font-semibold text-pearl shadow-md shadow-navy/20 hover:bg-ink-soft hover:shadow-navy/30',
              })}
            >
              Get a quote
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <button
            className="ml-auto flex size-11 items-center justify-center rounded-full border border-border text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        <ScrollProgress />
      </header>

      <div
        className={cn(
          'fixed inset-x-0 bottom-0 z-30 overflow-y-auto bg-pearl transition-all duration-300 md:hidden',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0',
        )}
        style={{ top: scrolled ? '4rem' : '5rem' }}
      >
        <nav
          onClick={() => setOpen(false)}
          aria-label="Mobile"
          className="container-page flex flex-col py-6"
        >
          {mobileNav.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex items-baseline gap-4 border-b border-border py-4 font-display text-3xl',
                  isActive
                    ? 'text-navy underline decoration-brand decoration-4 underline-offset-8'
                    : 'text-ink',
                )
              }
            >
              <span className="font-sans text-xs text-muted-foreground tabular-nums">0{i + 1}</span>
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/quote"
            className={buttonVariants({
              size: 'lg',
              className: 'ph-arrow-btn mt-8 w-full rounded-full bg-navy text-pearl hover:bg-ink-soft',
            })}
          >
            Get a free quote <ArrowRight className="size-4" />
          </Link>
          <div className="mt-8 space-y-4 text-sm text-muted-foreground">
            <a href={business.phoneHref} className="flex items-center gap-3 font-medium text-ink">
              <Phone className="size-4 text-brand-deep" /> {business.phoneDisplay}
            </a>
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-deep" />
              {business.addressLines.join(', ')}
            </p>
            <p className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-brand-deep" /> {business.hours}
            </p>
          </div>
        </nav>
      </div>
    </>
  )
}

function Footer() {
  const { data: services } = useServices()
  const open = useOpenNow()
  const wa = whatsappHref()
  const head = 'font-display text-sm font-bold tracking-wide text-white uppercase'
  const link = 'text-white/70 transition-colors duration-200 hover:text-brand'
  return (
    <footer className="geo-dark relative bg-navy text-sm text-white/70">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.3fr]">
        <div className="space-y-4">
          <Logo onDark className="h-20" />
          <p className="max-w-xs">
            {business.legalName}: graphic design, printing, signage and branding for businesses and
            individuals across Abu Dhabi and the UAE.
          </p>
          <div className="flex items-center gap-3">
            {business.instagram && (
              <a
                href={business.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-navy"
              >
                <InstagramIcon className="size-4" />
              </a>
            )}
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-navy"
              >
                <MessageCircle className="size-4" />
              </a>
            )}
            <a
              href={business.mapLink}
              target="_blank"
              rel="noreferrer"
              aria-label="Find us on the map"
              className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-navy"
            >
              <MapPin className="size-4" />
            </a>
          </div>
        </div>
        <div className="space-y-3">
          <h3 className={head}>Explore</h3>
          <ul className="space-y-2">
            {[...nav, { to: '/quote', label: 'Get a quote' }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className={head}>Services</h3>
          <ul className="space-y-2">
            {services?.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className={link}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className={head}>Visit or call</h3>
          <p className="flex gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
            <a
              href={business.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Print Hub location in Google Maps"
              className={link}
            >
              {business.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </a>
          </p>
          <p className="flex gap-2">
            <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
            <a href={business.phoneHref} className={link}>
              {business.phoneDisplay}
            </a>
          </p>
          {business.email && (
            <p className="flex gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand" />
              <a href={`mailto:${business.email}`} className={link}>
                {business.email}
              </a>
            </p>
          )}
          <p className="flex gap-2">
            <Clock className="mt-0.5 size-4 shrink-0 text-brand" />
            <span>
              {business.hours}
              <span className="mt-1 flex items-center gap-2 font-medium text-white">
                <span className={cn('size-2 rounded-full', open ? 'bg-[#22a35a]' : 'bg-red-500')} />
                {open ? 'Open now' : 'Closed now'}
              </span>
            </span>
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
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

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={cn(
        'fixed right-5 bottom-24 z-50 flex size-11 items-center justify-center rounded-full border border-border bg-white text-navy shadow-lg transition-all hover:border-brand hover:bg-brand',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <ArrowUp className="size-5" />
    </button>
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
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/30 transition-transform hover:scale-105"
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
    <div className="flex min-h-screen flex-col bg-pearl text-ink">
      <a
        href="#main"
        className="sr-only z-[200] rounded bg-brand px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  )
}
