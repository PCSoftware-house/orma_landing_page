import { Link } from 'react-router'
import { useNoIndex } from '../hooks/useSeo'

export default function NotFoundPage() {
  useNoIndex('Pagina non trovata — PC Software')

  return (
    <section className="mx-auto max-w-6xl px-4 pb-28 pt-32 sm:px-6">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-faint">Errore 404</p>
        <h1 className="text-ink mt-3 pb-2 text-[2.125rem] font-medium leading-[1.15] tracking-[-0.045em] sm:text-5xl">
          Pagina non trovata
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
          L&apos;indirizzo che hai aperto non esiste o è stato spostato.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Link to="/" className="btn-primary !h-10 !px-4">
            Torna all&apos;inizio
          </Link>
          <Link to="/orma" className="btn-secondary !h-10 !px-4">
            Orma
          </Link>
          <Link to="/websites" className="btn-secondary !h-10 !px-4">
            Siti web
          </Link>
        </div>
      </div>
    </section>
  )
}
