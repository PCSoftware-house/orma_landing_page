import { readConsent } from './consent'

// Il consenso e il caricamento di gtag restano in CookieBanner: qui si inviano solo eventi,
// e solo se l'utente ha accettato.

export function track(name, params = {}) {
  if (typeof window.gtag !== 'function' || readConsent() !== 'granted') return
  window.gtag('event', name, params)
}

let lastUrl = null

// La prima pagina la conta già gtag('config') in CookieBanner: qui solo i cambi di rotta.
export function trackPageView(pathname) {
  const url = window.location.origin + pathname
  const previous = lastUrl
  lastUrl = url
  if (previous === null || previous === url) return
  track('page_view', { page_location: url, page_title: document.title, page_referrer: previous })
}

export const trackGatewayClick = (site) => track(`gateway_${site}_click`)

export const trackWhatsappClick = (site, contact) =>
  track(`whatsapp_${site}_click`, { contact: contact.toLowerCase() })
