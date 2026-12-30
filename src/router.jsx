import { createBrowserRouter } from 'react-router'
import { siteFor } from './config/site'
import SiteLayout from './layouts/SiteLayout'
import GatewayPage from './pages/GatewayPage'

const lazyPage = (load) => async () => ({ Component: (await load()).default })

// Mentre arriva la pagina si vede solo il fondo, già del colore del sito.
function RouteFallback() {
  return <div data-site={siteFor(window.location.pathname).id} className="min-h-screen bg-canvas" aria-hidden="true" />
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: SiteLayout,
    HydrateFallback: RouteFallback,
    children: [
      { index: true, Component: GatewayPage },
      { path: 'orma', lazy: lazyPage(() => import('./pages/OrmaLandingPage')) },
      { path: 'websites', lazy: lazyPage(() => import('./pages/WebsitesPage')) },
      { path: 'about', lazy: lazyPage(() => import('./pages/AboutPage')) },
      { path: '*', lazy: lazyPage(() => import('./pages/NotFoundPage')) },
    ],
  },
])
