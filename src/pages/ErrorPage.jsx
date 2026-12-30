// Al posto dell'errore tecnico del router: capita se cade la connessione mentre arriva una pagina.
// È importata subito, non a parte: altrimenti in quel momento non arriverebbe nemmeno lei.
export default function ErrorPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-28 pt-32 sm:px-6">
      <div role="alert" className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <h1 className="text-ink pb-2 text-[2.125rem] font-medium leading-[1.15] tracking-[-0.045em] sm:text-5xl">
          La pagina non si è caricata
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">Controlla la connessione e riprova.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <button type="button" className="btn-primary !h-10 !px-4" onClick={() => window.location.reload()}>
            Riprova
          </button>
          <a href="/" className="btn-secondary !h-10 !px-4">
            Torna all&apos;inizio
          </a>
        </div>
      </div>
    </section>
  )
}
