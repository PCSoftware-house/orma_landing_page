import { Link } from 'react-router'

// Unico rimando al gestionale in tutto il sito "Siti web".
export default function OrmaLine() {
  return (
    <p className="mx-auto max-w-6xl px-4 pb-12 text-center text-[14px] text-muted sm:px-6">
      Gestisci un bar o ristorante?{' '}
      <Link to="/orma" className="tap gap-1 whitespace-nowrap inline-flex font-medium text-ink underline-offset-4 hover:underline">
        Scopri Orma
        <span aria-hidden="true">→</span>
      </Link>
    </p>
  )
}
