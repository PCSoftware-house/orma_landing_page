import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import HeroNote from '../ui/HeroNote'
import MainAppWindow from './MainAppWindow'

const NOTES = ['Collegabile al tuo sito web', 'Attivo in 5 minuti', 'Nessun hardware dedicato']

export default function HeroSection() {
  return (
    <section id="prodotto" className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:pb-28 sm:pt-32 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <h1 className="text-ink mx-auto max-w-5xl text-balance pb-2 text-[2.125rem] font-medium leading-[1.15] tracking-[-0.045em] sm:text-5xl lg:text-[3.25rem]">
          Dal primo click sul tuo sito al tavolo in sala.
          <br />
          Governa il tuo locale al massimo delle potenzialità.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
          In sala Orma azzera gli errori sulle comande e sincronizza cassa, palmari e KDS cucina in
          un secondo. E se colleghi il tuo sito web, menu e prenotazioni online arrivano dritti al
          gestionale.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <Link to="/orma#contatti" className="btn-primary group !h-10 !px-4">
            Prova ora
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="transition group-hover:translate-x-0.5"
            />
          </Link>
          <Link to="/orma#contatti" className="btn-secondary !h-10 !px-4">
            Richiedi una Demo
          </Link>
        </div>

        <HeroNote items={NOTES} />
      </div>

      <div className="relative mt-12 sm:mt-16">
        <MainAppWindow />
      </div>

      <p className="mx-auto mt-3 flex max-w-2xl items-start justify-center gap-2 text-center text-xs leading-relaxed text-faint sm:text-sm">
        <span aria-hidden="true" className="mt-[0.45em] hidden h-1.5 w-1.5 shrink-0 sm:block rounded-full bg-accent" />
        <span>
          Anteprima interattiva a scopo dimostrativo. La piattaforma completa Orma integra
          funzionalità avanzate e personalizzazioni su misura per la gestione totale del tuo locale.
        </span>
      </p>
    </section>
  )
}
