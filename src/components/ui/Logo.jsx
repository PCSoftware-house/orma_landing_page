import { Link } from 'react-router'

const stroke = { fill: 'none', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

// Stessa cornice per tutti: cambia solo il segno interno.
const GLYPHS = {
  orma: (
    <>
      <path d="M8 15.5V8.5h5.2" stroke="rgb(var(--spark))" {...stroke} />
      <circle cx="15.2" cy="15.2" r="1.35" fill="rgb(var(--ink))" />
    </>
  ),
  websites: (
    <>
      <path d="M6.5 9h11" stroke="rgb(var(--spark))" {...stroke} />
      <path d="M7.5 13h5M7.5 16h3" stroke="rgb(var(--ink) / 0.6)" {...stroke} />
    </>
  ),
  company: (
    <>
      <path d="M9.2 8.2v7.6" stroke="rgb(var(--spark))" {...stroke} />
      <path d="M14.8 8.2v7.6" stroke="rgb(var(--ink))" {...stroke} />
    </>
  ),
}

export function LogoMark({ variant = 'orma', className = 'h-5 w-5', style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <rect
        x="2.25"
        y="2.25"
        width="19.5"
        height="19.5"
        rx="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        className="text-ink"
      />
      {GLYPHS[variant]}
    </svg>
  )
}

export default function Logo({ site, className = '', onClick }) {
  return (
    <Link to={site.home} onClick={onClick} className={`inline-flex shrink-0 items-center gap-2 ${className}`}>
      <LogoMark variant={site.mark} />
      <span className="whitespace-nowrap text-[14px] font-medium tracking-tight text-ink">
        {site.wordmark}
        {site.suffix ? <span className="text-muted"> · {site.suffix}</span> : null}
      </span>
    </Link>
  )
}
