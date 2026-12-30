import { createBrowserRouter } from 'react-router'
import { siteFor } from './config/site'
import SiteLayout from './layouts/SiteLayout'
import ErrorPage from './pages/ErrorPage'
import GatewayPage from './pages/GatewayPage'

// Se il file di una pagina non arriva, di solito il sito è stato aggiornato mentre era aperto: si apre
// da capo la pagina scelta, nella versione nuova. Succede solo mentre è in corso una navigazione
// chiesta dall'utente. Al primo caricamento non ce n'è una, quindi se il file manca ancora resta
// ErrorPage: il ricaricamento non può ripetersi da solo.
function restartAt(path) {
  const pending = router.state.navigation.location
  if (!path || pending?.pathname !== path || !navigator.onLine) return false
  window.location.assign(path)
  return true
}

const lazyPage = (load, path) => async () => {
  try {
    return { Component: (await load()).default }
  } catch (error) {
    // La pagina sta già ripartendo: nel frattempo resta quella che si vede.
    if (restartAt(path)) return new Promise(() => {})
    throw error
  }
}

// Mentre arriva la pagina si vede solo il fondo, già del colore del sito.
function RouteFallback() {
  return <div data-site={siteFor(window.location.pathname).id} className="min-h-screen bg-canvas" aria-hidden="true" />
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: SiteLayout,
    HydrateFallback: RouteFallback,
    ErrorBoundary: ErrorPage,
    children: [
      {
        ErrorBoundary: ErrorPage,
        children: [
          { index: true, Component: GatewayPage },
          { path: 'orma', lazy: lazyPage(() => import('./pages/OrmaLandingPage'), '/orma') },
          { path: 'websites', lazy: lazyPage(() => import('./pages/WebsitesPage'), '/websites') },
          { path: 'about', lazy: lazyPage(() => import('./pages/AboutPage'), '/about') },
          { path: '*', lazy: lazyPage(() => import('./pages/NotFoundPage')) },
        ],
      },
    ],
  },
])
