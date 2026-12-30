import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import azzurramarePreview from '../assets/works/azzurramare.webp'
import madmuvPreview from '../assets/works/madmuv.webp'
import PrivacyPolicyModal from '../components/legal/PrivacyPolicyModal'
import { LogoMark } from '../components/ui/Logo'
import { SITES } from '../config/site'
import { useSeo } from '../hooks/useSeo'
import { trackGatewayClick } from '../lib/analytics'

// La sala vista dall'alto, come nella pianta di Orma. I tavoli occupati sono pieni.
const TABLES = [
  { n: 101, x: 70, y: 74, busy: true },
  { n: 102, x: 212, y: 74 },
  { n: 103, x: 360, y: 74, round: true },
  { n: 104, x: 508, y: 74 },
  { n: 105, x: 650, y: 74, busy: true },
  { n: 201, x: 70, y: 214, round: true },
  { n: 202, x: 236, y: 214, wide: true, busy: true },
  { n: 203, x: 420, y: 214 },
  { n: 204, x: 584, y: 214, wide: true },
  { n: 301, x: 70, y: 354 },
  { n: 302, x: 212, y: 354 },
  { n: 303, x: 360, y: 354, round: true, busy: true },
  { n: 304, x: 508, y: 354 },
  { n: 305, x: 650, y: 354 },
]

function Table({ n, x, y, wide, round, busy }) {
  const w = wide ? 116 : 68
  const h = 68
  const chairs = wide
    ? [[-28, -1], [28, -1], [-28, 1], [28, 1]]
    : [[0, -1], [0, 1]]
  return (
    <g transform={`translate(${x} ${y})`} className={busy ? 'table busy' : 'table'}>
      {chairs.map(([cx, side]) => (
        <rect key={`${cx}${side}`} className="chair" x={cx - 12} y={side < 0 ? -h / 2 - 11 : h / 2 + 5} width="24" height="6" rx="3" />
      ))}
      <rect className="top" x={-w / 2} y={-h / 2} width={w} height={h} rx={round ? h / 2 : 12} />
      <text textAnchor="middle" y="5">
        {n}
      </text>
    </g>
  )
}

function Floor() {
  return (
    <svg viewBox="0 0 720 400" preserveAspectRatio="xMidYMin slice" className="floor">
      {TABLES.map((table) => (
        <Table key={table.n} {...table} />
      ))}
    </svg>
  )
}

function Works() {
  return (
    <div className="works">
      <img src={madmuvPreview} alt="" width={960} height={600} decoding="async" />
      <img src={azzurramarePreview} alt="" width={960} height={600} decoding="async" />
    </div>
  )
}

const CHOICES = [
  {
    site: SITES.orma,
    kicker: 'Gestionale',
    title: 'Orma',
    body: 'Cassa, sala, comande e prenotazioni per il tuo locale.',
    cta: 'Entra in Orma',
    Visual: Floor,
  },
  {
    site: SITES.websites,
    kicker: 'Su misura',
    title: 'Siti web',
    body: 'Progettiamo e sviluppiamo il sito della tua attività.',
    cta: 'Scopri i siti web',
    Visual: Works,
  },
]

function Door({ choice }) {
  const { site, Visual } = choice

  function enter() {
    // Serve alla transizione: la metà scelta si apre fino a coprire lo schermo (index.css).
    document.documentElement.dataset.door = site.id
    trackGatewayClick(site.id)
  }

  return (
    <Link to={site.home} viewTransition onClick={enter} data-site={site.id} className={`door door-${site.id}`}>
      <div className="door-visual" aria-hidden="true">
        <Visual />
      </div>
      <div className="door-text">
        <p className="door-kicker">{choice.kicker}</p>
        <h2 className="door-title">
          <LogoMark variant={site.mark} className="door-mark" />
          {choice.title}
        </h2>
        <p className="door-body">{choice.body}</p>
        <span className="door-cta">
          {choice.cta}
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

// Due metà, una nera e una grigia. La domanda sta sul confine: affiancate lo attraversa e si
// inverte, sul telefono ne ha una riga sopra e una sotto.
export default function GatewayPage() {
  useSeo('/')
  const [privacyOpen, setPrivacyOpen] = useState(false)

  // Le due pagine si scaricano mentre si sceglie: al tocco la metà si apre senza attese.
  useEffect(() => {
    const timer = setTimeout(() => {
      // Se non arrivano ora ci riprova il router al tocco.
      import('./OrmaLandingPage').catch(() => {})
      import('./WebsitesPage').catch(() => {})
    }, 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="gateway">
      <div className="doors">
        {CHOICES.map((choice) => (
          <Door key={choice.site.id} choice={choice} />
        ))}
      </div>

      <h1 className="question">
        <span>Di cosa </span>
        <span>hai bisogno?</span>
      </h1>

      <div className="gateway-top">
        <span className="gateway-brand">
          <LogoMark variant="company" />
          PC Software
        </span>
        <Link to="/about" className="gateway-about tap">
          Chi siamo
        </Link>
      </div>

      <footer className="gateway-legal">
        <p>Attività in fase di costituzione.</p>
        <div>
          <button type="button" className="tap" onClick={() => setPrivacyOpen(true)}>
            Privacy
          </button>
          <button
            type="button"
            className="tap"
            onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
          >
            Cookie
          </button>
        </div>
      </footer>
      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  )
}
