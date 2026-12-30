import Reveal from '../ui/Reveal'
import Swipe from '../ui/Swipe'

const ROWS = [
  {
    title: 'Presenza Web & Traffico Pubblicitario',
    today:
      'Spendi soldi in pubblicità sui social ma rimandi i clienti a un menu PDF illeggibile o a un telefono che squilla mentre sei occupato a servire.',
    next: 'Colleghi a Orma un sito web ultra-veloce che trasforma chi ti vede online in prenotazioni reali sul gestionale, senza intermediari o commissioni.',
  },
  {
    title: 'Menu sincronizzato',
    today:
      'Piatti esauriti comunicati a voce, listini da ristampare e cameriere che deve tornare al tavolo a dire “questo è finito”.',
    next: 'Cambi un prezzo o disattivi un piatto finito dal telefono: si aggiorna all’istante sul palmare del cameriere, sul QR code al tavolo e, se collegato, sul tuo sito web. Meno malintesi in sala.',
  },
  {
    title: 'Rotazione Tavoli e Comande',
    today: 'Malintesi tra sala e cucina, comande perse e tempi di attesa che si allungano.',
    next: 'Passaggio istantaneo tra cassa, palmare e KDS cucina. Meno errori sulle comande e attese più brevi.',
  },
]

export default function ComparisonSection() {
  return (
    <section id="confronto" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
      <Reveal className="max-w-2xl">
        <h2 className="text-balance text-[1.75rem] font-medium leading-[1.2] tracking-[-0.04em] text-ink sm:text-4xl">
          La differenza tra rincorrere il locale e averne il controllo.
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Vedi cosa cambia concretamente durante il servizio di ogni giorno.
        </p>
      </Reveal>

      <Swipe label="Oggi e con Orma a confronto" className="mt-8 grid sm:mt-12 gap-4 lg:grid-cols-3">
        {ROWS.map((row, index) => (
          <Reveal
            as="article"
            key={row.title}
            delay={index * 80}
            className="flex flex-col rounded-xl border border-line bg-surface p-5"
          >
            <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-ink">{row.title}</h3>
            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-faint">Oggi</p>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{row.today}</p>
            </div>
            <div className="mt-5 border-t border-line pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                Con Orma
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink">{row.next}</p>
            </div>
          </Reveal>
        ))}
      </Swipe>
    </section>
  )
}
