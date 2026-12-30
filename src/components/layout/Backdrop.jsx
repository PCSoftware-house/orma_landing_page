// Lo sfondo è il colore pieno del sito (bg-canvas): qui c'è solo una grana leggera, come su carta.
export default function Backdrop() {
  return <div className="grain pointer-events-none fixed inset-0 opacity-[0.035]" aria-hidden="true" />
}
