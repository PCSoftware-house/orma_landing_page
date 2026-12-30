import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { readConsent, writeConsent } from '../../lib/consent'

const GA_MEASUREMENT_ID = 'G-J3NG91KYT9'

function ensureGtag() {
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
  }
}

function loadAnalytics() {
  ensureGtag()
  window.gtag('consent', 'update', { analytics_storage: 'granted' })
  if (!document.querySelector('script[data-orma-ga]')) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
    script.dataset.ormaGa = GA_MEASUREMENT_ID
    document.head.appendChild(script)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID)
}

// compact: versione bassa e senza blocco dello scroll per la pagina di scelta. Pubblica il proprio
// ingombro in --cookie-space, così la pagina gli riserva spazio e il banner non copre nulla.
export default function CookieBanner({ compact = false }) {
  // Si decide prima di disegnare, così la pagina non si sposta quando compare.
  const [visible, setVisible] = useState(() => !['granted', 'denied'].includes(readConsent()))
  const [nudge, setNudge] = useState(false)
  const nudgeTimer = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    const stored = readConsent()
    if (stored === 'granted') loadAnalytics()
    else if (stored !== 'denied') setVisible(true)

    function open() {
      setVisible(true)
    }
    window.addEventListener('open-cookie-settings', open)
    return () => window.removeEventListener('open-cookie-settings', open)
  }, [])

  useEffect(() => {
    if (!visible || compact) return undefined
    const html = document.documentElement
    const body = document.body
    const previousHtml = html.style.overflow
    const previousBody = body.style.overflow
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    function flash() {
      setNudge(true)
      clearTimeout(nudgeTimer.current)
      nudgeTimer.current = setTimeout(() => setNudge(false), 900)
    }
    function blockScroll(event) {
      event.preventDefault()
      flash()
    }
    function blockKeys(event) {
      const keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']
      if (!keys.includes(event.key)) return
      event.preventDefault()
      flash()
    }
    window.addEventListener('wheel', blockScroll, { passive: false })
    window.addEventListener('touchmove', blockScroll, { passive: false })
    window.addEventListener('keydown', blockKeys)
    return () => {
      html.style.overflow = previousHtml
      body.style.overflow = previousBody
      window.removeEventListener('wheel', blockScroll)
      window.removeEventListener('touchmove', blockScroll)
      window.removeEventListener('keydown', blockKeys)
      clearTimeout(nudgeTimer.current)
      setNudge(false)
    }
  }, [visible, compact])

  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!visible || !compact || !panel) return undefined
    const root = document.documentElement
    const publish = () => root.style.setProperty('--cookie-space', `${panel.offsetHeight + 8}px`)
    publish()
    const observer = new ResizeObserver(publish)
    observer.observe(panel)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--cookie-space')
    }
  }, [visible, compact])

  function accept() {
    writeConsent('granted')
    loadAnalytics()
    setVisible(false)
  }

  function reject() {
    writeConsent('denied')
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: 'denied' })
    }
    setVisible(false)
  }

  if (!visible) return null

  if (compact) {
    return (
      <aside
        ref={panelRef}
        className="fixed bottom-2 left-1/2 z-[70] flex w-[min(44rem,calc(100%-1rem))] -translate-x-1/2 flex-col gap-2.5 rounded-xl border border-ink/20 bg-surface p-3 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:flex-row sm:items-center sm:gap-4"
        aria-label="Informativa cookie"
      >
        <p className="flex-1 text-[12px] leading-snug text-muted">
          Usiamo cookie tecnici essenziali e, solo se accetti, cookie analitici anonimi per misurare il traffico.
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn-primary !min-h-10 flex-1 whitespace-nowrap" onClick={accept}>
            Accetta tutti
          </button>
          <button type="button" className="btn-secondary !min-h-10 flex-1 whitespace-nowrap" onClick={reject}>
            Solo essenziali
          </button>
        </div>
      </aside>
    )
  }

  return (
    <aside
      className={`fixed bottom-4 left-1/2 z-[70] w-[min(28rem,calc(100%-2rem))] -translate-x-1/2 rounded-2xl border bg-surface p-4 sm:p-5 transition duration-200 ${
        nudge
          ? 'border-accent shadow-[0_24px_80px_rgba(0,0,0,0.45)]'
          : 'border-ink/20 shadow-[0_24px_80px_rgba(0,0,0,0.45)]'
      }`}
      aria-label="Informativa cookie"
    >
      <p className="text-[14px] font-medium tracking-[-0.02em] text-ink">Informativa Privacy &amp; Cookie</p>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        Utilizziamo cookie tecnici essenziali e cookie analitici anonimi per analizzare il traffico e
        migliorare l&apos;esperienza sul sito.
      </p>
      {nudge ? (
        <p className="mt-3 text-[12px] font-medium text-ink">Scegli un&apos;opzione per scorrere il sito.</p>
      ) : null}
      <div className="mt-4 flex gap-2">
        <button type="button" className="btn-primary !h-11 flex-1 !px-3" onClick={accept}>
          Accetta tutti
        </button>
        <button type="button" className="btn-secondary !h-11 flex-1 !px-3" onClick={reject}>
          Solo essenziali
        </button>
      </div>
    </aside>
  )
}
