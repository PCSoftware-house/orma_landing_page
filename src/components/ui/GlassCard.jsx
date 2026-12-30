// Scheda a colore pieno. Con data-tone prende uno dei toni della palette (vedi src/index.css).
export default function GlassCard({ as: Tag = 'div', className = '', interactive = false, children, ...rest }) {
  return (
    <Tag
      className={`relative overflow-hidden rounded-xl border border-line bg-surface transition duration-300 hover:-translate-y-px hover:border-ink/25 ${
        interactive ? 'active:border-ink/30' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
