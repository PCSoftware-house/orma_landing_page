import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router'
import Reveal from '../ui/Reveal'

const QUESTIONS = [
  {
    q: 'Serve un hardware speciale o una cassa dedicata?',
    a: 'No. Orma funziona su qualsiasi iPad, tablet Android, PC o smartphone che già possiedi.',
  },
  {
    q: 'Quanto ci vuole per configurare il menu e la sala?',
    a: 'Meno di 10 minuti. Puoi caricare il tuo menu o chiedere al nostro supporto di configurarlo per te.',
  },
  {
    q: 'Il personale deve fare un corso per imparare a usarlo?',
    a: "L'interfaccia è progettata per essere istantanea. Qualsiasi cameriere o operatore impara a usarlo in 5 minuti.",
  },
  {
    q: 'Posso collegare Orma al sito web del mio locale?',
    a: 'Sì, è un’opzione che attiviamo a richiesta: menu, prenotazioni ed eventi si sincronizzano tra sito e gestionale. Orma funziona anche senza sito.',
  },
  {
    q: 'Come posso provare Orma nel mio locale?',
    a: "Contattaci direttamente: analizzeremo le esigenze della tua sala e della tua cucina e ti attiveremo un accesso dimostrativo guidato senza alcun costo d'ingresso.",
  },
]

export default function FaqSection({ title = 'Domande frequenti', items = QUESTIONS, body, cta }) {
  const [open, setOpen] = useState(0)
  // Con un testo introduttivo le domande si affiancano al titolo invece di stare sotto.
  const split = Boolean(body)

  return (
    <section
      id="faq"
      className={`mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28 ${
        split ? 'lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-14' : ''
      }`}
    >
      <Reveal className={split ? 'lg:sticky lg:top-28 lg:self-start' : undefined}>
        <h2 className="text-balance text-[1.75rem] font-medium leading-[1.2] tracking-[-0.04em] text-ink sm:text-4xl">{title}</h2>
        {body ? <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">{body}</p> : null}
        {cta ? (
          <Link to={cta.to} className="btn-secondary mt-6">
            {cta.label}
          </Link>
        ) : null}
      </Reveal>
      <Reveal
        delay={80}
        className={`mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface sm:mt-10 ${
          split ? 'lg:mt-0' : 'max-w-3xl'
        }`}
      >
        {items.map((item, index) => {
          const expanded = open === index
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-[15px] font-medium text-ink">{item.q}</span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-muted transition-transform duration-200 ${
                    expanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {expanded ? (
                <p className="px-5 pb-5 text-[14px] leading-relaxed text-muted">{item.a}</p>
              ) : null}
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}
