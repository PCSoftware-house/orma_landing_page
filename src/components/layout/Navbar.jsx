import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router'
import Logo from '../ui/Logo'

// Le voci con ancora puntano alla pagina già aperta: solo quelle verso altre pagine hanno lo stato attivo.
function NavItem({ link, className, onClick }) {
  const isAnchor = link.to.includes('#')
  const stateClass = (active) =>
    `${className} transition ${
      active ? 'bg-ink/10 text-ink' : 'text-muted hover:bg-ink/[0.06] hover:text-ink'
    }`
  if (isAnchor) {
    return (
      <Link to={link.to} className={stateClass(false)} onClick={onClick}>
        {link.label}
      </Link>
    )
  }
  return (
    <NavLink to={link.to} className={({ isActive }) => stateClass(isActive)} onClick={onClick}>
      {link.label}
    </NavLink>
  )
}

function skipToContent(event) {
  const main = document.getElementById('contenuto')
  if (!main) return
  event.preventDefault()
  main.focus({ preventScroll: true })
  main.scrollIntoView()
}

export default function Navbar({ site }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const { pathname } = useLocation()
  const { nav, cta } = site

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Un tocco fuori dal menu o Esc lo chiudono.
  useEffect(() => {
    if (!menuOpen) return undefined
    function onPointer(event) {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }
    function onKey(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <a
        href="#contenuto"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-canvas"
      >
        Vai al contenuto
      </a>
      <header ref={headerRef} className="fixed left-1/2 top-3 sm:top-4 z-50 w-[min(72rem,calc(100%-1.5rem))] -translate-x-1/2">
        <div className="relative flex h-12 items-center gap-2 rounded-2xl border border-line bg-canvas px-2.5 sm:px-3">
          <Logo site={site} className="tap" onClick={() => setMenuOpen(false)} />

          <nav className="ml-6 hidden items-center gap-1 md:flex" aria-label="Principale">
            {nav.map((link) => (
              <NavItem key={link.to} link={link} className="tap rounded-md px-2.5 py-1.5 text-[13px]" />
            ))}
          </nav>

          <div className="ml-auto hidden items-center md:flex">
            <Link to={cta.to} className="btn-primary group !min-h-9">
              {cta.label}
              <ArrowRight
                size={14}
                strokeWidth={1.5}
                className="transition group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <button
            type="button"
            className="-mr-1.5 ml-auto inline-flex h-11 w-11 items-center justify-center rounded-md text-muted transition hover:bg-ink/[0.06] hover:text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>

        {menuOpen ? (
          <div className="mt-2 max-h-[calc(100svh-5rem)] overflow-y-auto rounded-2xl border border-line bg-canvas p-2 shadow-window md:hidden">
            <nav className="flex flex-col" aria-label="Mobile">
              {nav.map((link) => (
                <NavItem
                  key={link.to}
                  link={link}
                  className="flex min-h-12 items-center rounded-lg px-3 text-[16px]"
                  onClick={() => setMenuOpen(false)}
                />
              ))}
            </nav>
            <div className="mt-2 border-t border-line p-2">
              <Link to={cta.to} className="btn-primary !h-12 w-full !text-[15px]" onClick={() => setMenuOpen(false)}>
                {cta.label}
              </Link>
            </div>
          </div>
        ) : null}
      </header>
    </>
  )
}
