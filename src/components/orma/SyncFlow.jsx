import { ArrowRight, Link2 } from 'lucide-react'
import { Fragment } from 'react'
import { Link } from 'react-router'
import { SYNC } from '../../data/orma'
import GlassCard from '../ui/GlassCard'
import { LogoMark } from '../ui/Logo'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

// Sul riquadro d'accento il simbolo diventa tutto scuro, altrimenti si perderebbe.
const ON_ACCENT = { '--ink': 'var(--on-accent)', '--spark': 'var(--on-accent)' }

function Node({ node }) {
  const Icon = node.icon
  const isHub = node.id === 'orma'
  return (
    <div className="flex flex-col items-center text-center md:w-44">
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
          isHub ? 'border-accent bg-accent text-on-accent' : 'border-line bg-elevate text-ink'
        }`}
      >
        {Icon ? <Icon size={20} strokeWidth={1.5} aria-hidden="true" /> : <LogoMark className="h-6 w-6" style={ON_ACCENT} />}
      </span>
      <p className="mt-3 text-[14px] font-medium text-ink">{node.label}</p>
      <p className="mt-1 text-[12px] text-muted">{node.detail}</p>
    </div>
  )
}

export default function SyncFlow() {
  return (
    <section id="sito" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
      <Reveal className="mb-5 flex">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[12px] font-medium text-ink">
          <Link2 size={13} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
          {SYNC.badge}
        </span>
      </Reveal>
      <Reveal>
        <SectionHeading eyebrow={SYNC.eyebrow} title={SYNC.title} body={SYNC.body} />
      </Reveal>
      <Reveal delay={80}>
        <GlassCard className="px-5 py-8 sm:px-10 sm:py-10">
          <div className="flex flex-col items-center md:flex-row md:items-start md:justify-center">
            {SYNC.nodes.map((node, index) => (
              <Fragment key={node.id}>
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="sync-line my-3 h-10 w-px md:mx-2 md:mb-0 md:mt-7 md:h-px md:max-w-[9rem] md:flex-1"
                  />
                ) : null}
                <Node node={node} />
              </Fragment>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-xl border-t border-line pt-6 text-center text-[14px] leading-relaxed text-muted">
            {SYNC.caption}
          </p>
          <p className="mt-4 text-center">
            <Link
              to={SYNC.link.to}
              className="tap group inline-flex items-center gap-1.5 text-[14px] font-medium text-ink underline-offset-4 hover:underline"
            >
              {SYNC.link.label}
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
            </Link>
          </p>
        </GlassCard>
      </Reveal>
    </section>
  )
}
