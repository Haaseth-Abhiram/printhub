import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { RouteError } from '@/components/layout/RouteError'
import { SiteLayout } from '@/components/layout/SiteLayout'

const HomePage = lazy(() => import('@/pages/HomePage'))
const ServicesPage = lazy(() => import('@/pages/ServicesPage'))
const ServiceDetailPage = lazy(() => import('@/pages/ServiceDetailPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const LoadersPage = lazy(() => import('@/pages/LoadersPage'))
const DesignsPage = lazy(() => import('@/pages/DesignsPage'))
const GiftsPage = lazy(() => import('@/pages/GiftsPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const QuotePage = lazy(() => import('@/pages/QuotePage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const AdminLoginPage = lazy(() => import('@/pages/admin/AdminLoginPage'))
const AdminDashboardPage = lazy(() => import('@/pages/admin/AdminDashboardPage'))

const page = (node: ReactNode) => (
  <Suspense fallback={<div data-route-pending className="min-h-[60vh]" />}>{node}</Suspense>
)

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    errorElement: <RouteError />,
    children: [
      { path: '/', element: page(<HomePage />) },
      { path: '/services', element: page(<ServicesPage />) },
      { path: '/services/:slug', element: page(<ServiceDetailPage />) },
      { path: '/loaders', element: page(<LoadersPage />) },
      { path: '/designs', element: page(<DesignsPage />) },
      { path: '/gifts', element: page(<GiftsPage />) },
      { path: '/about', element: page(<AboutPage />) },
      { path: '/contact', element: page(<ContactPage />) },
      { path: '/quote', element: page(<QuotePage />) },
      { path: '*', element: page(<NotFoundPage />) },
    ],
  },
  { path: '/admin/login', element: page(<AdminLoginPage />), errorElement: <RouteError /> },
  { path: '/admin', element: page(<AdminDashboardPage />), errorElement: <RouteError /> },
])
