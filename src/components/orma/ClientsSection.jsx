import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { CLIENTS, CLIENTS_CTA, CLIENTS_INTRO } from '../../data/orma'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Swipe from '../ui/Swipe'

function ClientLogo({ client }) {
  if (client.logo) {
    return <img src={client.logo} alt="" className="h-16 w-16 shrink-0 rounded-2xl object-contain" />
  }
  return (
    <span
      aria-hidden="true"
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent text-[20px] font-medium tracking-[-0.03em] text-on-accent"
    >
      {client.monogram}
    </span>
  )
}

function ClientCard({ client }) {
  const context = [client.sector, client.city].filter(Boolean).join(' · ')
  return (
    <GlassCard interactive className="flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-center gap-4">
        <ClientLogo client={client} />
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{context}</p>
          <h3 className="mt-1.5 text-[20px] font-medium leading-tight tracking-[-0.03em] text-ink sm:text-[22px]">
            {client.url ? (
              <a href={client.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {client.name}
              </a>
            ) : (
              client.name
            )}
          </h3>
        </div>
      </div>
      <p className="mt-5 max-w-xl text-[14px] leading-relaxed text-muted">{client.description}</p>
      {client.modules ? (
        <ul className="mt-auto grid gap-2 pt-6 sm:grid-cols-3">
          {client.modules.map(({ icon: Icon, label, detail }) => (
            <li key={label} className="flex items-center gap-3 rounded-lg border border-line bg-elevate px-3 py-2.5">
              <Icon size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-accent" />
              <span className="min-w-0">
                <span className="block text-[13px] font-medium text-ink">{label}</span>
                <span className="block text-[11px] text-muted">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </GlassCard>
  )
}

export default function ClientsSection() {
  return (
    <section id="clienti" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
      <Reveal>
        <SectionHeading {...CLIENTS_INTRO} />
      </Reveal>
      <Swipe label="Clienti di Orma" className="grid gap-4 lg:grid-cols-3">
        {CLIENTS.map((client) => (
          <Reveal key={client.name} className="h-full lg:col-span-2">
            <ClientCard client={client} />
          </Reveal>
        ))}
        <Reveal delay={80} className="h-full">
          <div className="flex h-full flex-col rounded-xl border border-dashed border-ink/25 p-6 sm:p-7">
            <h3 className="text-[17px] font-medium tracking-[-0.02em] text-ink">{CLIENTS_CTA.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{CLIENTS_CTA.body}</p>
            <div className="mt-auto pt-6">
              <Link to={CLIENTS_CTA.to} className="btn-secondary group">
                {CLIENTS_CTA.label}
                <ArrowRight
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="transition group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </Swipe>
    </section>
  )
}
