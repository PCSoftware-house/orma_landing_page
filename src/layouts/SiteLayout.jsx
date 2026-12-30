import { useEffect, useLayoutEffect, useState } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router'
import Backdrop from '../components/layout/Backdrop'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import CookieBanner from '../components/legal/CookieBanner'
import { siteFor, THEME_COLOR } from '../config/site'
import { useMotionTier } from '../hooks/useMotionTier'
import { trackPageView } from '../lib/analytics'

// Rimontato a ogni cambio di pathname: l'animazione d'ingresso si decide al montaggio,
// così i link ad ancore sulla stessa pagina non la riattivano.
function RouteView() {
  const navigationType = useNavigationType()
  const [animate] = useState(navigationType !== 'POP')
  return (
    <div className={animate ? 'page-enter' : undefined}>
      <Outlet />
    </div>
  )
}

export default function SiteLayout() {
  const tier = useMotionTier()
  const { pathname } = useLocation()
  const site = siteFor(pathname)
  const isGateway = site.id === 'gateway'

  useEffect(() => {
    document.documentElement.dataset.motion = tier
  }, [tier])

  // Verso della transizione tra pagina di scelta e siti: vedi "door" in index.css.
  useLayoutEffect(() => {
    document.documentElement.dataset.doors = isGateway ? 'close' : 'open'
  }, [isGateway])

  // Il colore del sito vale anche fuori dalla pagina: rimbalzo dello scorrimento e barra del browser.
  useEffect(() => {
    document.documentElement.dataset.site = site.id
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[site.id])
  }, [site.id])

  // Gli effetti della pagina (useSeo) girano prima di questo: il titolo è già quello nuovo.
  useEffect(() => {
    trackPageView(pathname)
  }, [pathname])

  return (
    <div data-site={site.id} className="relative isolate min-h-screen bg-canvas">
      <Backdrop />
      {isGateway ? null : <Navbar site={site} />}
      <main id="contenuto" tabIndex={-1} className="outline-none">
        <RouteView key={pathname} />
      </main>
      {isGateway ? null : <Footer site={site} />}
      <CookieBanner compact={isGateway} />
      <ScrollRestoration storageKey="orma-scroll" />
    </div>
  )
}
