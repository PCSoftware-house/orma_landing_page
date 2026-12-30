import { Check } from 'lucide-react'
import { PILLARS, PILLARS_INTRO } from '../../data/websites'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Swipe from '../ui/Swipe'
import { DesignVisual, PerformanceVisual, PlatformVisual } from './PillarVisuals'

const TONES = { performance: 'zafferano', platform: 'nero' }
const VISUALS = { design: DesignVisual, performance: PerformanceVisual, platform: PlatformVisual }

function PillarText({ pillar }) {
  const Icon = pillar.icon
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-elevate text-accent">
          <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="text-[19px] font-medium tracking-[-0.03em] text-ink sm:text-[22px]">{pillar.title}</h3>
      </div>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">{pillar.body}</p>
      <ul className="mt-5 space-y-2.5">
        {pillar.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-[14px] leading-snug text-ink">
            <Check size={16} strokeWidth={2} aria-hidden="true" className="mt-px shrink-0 text-accent" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function PillarsGrid() {
  return (
    <section id="cosa" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
      <Reveal>
        <SectionHeading {...PILLARS_INTRO} />
      </Reveal>
      <Swipe label="Cosa realizziamo" className="grid items-stretch gap-4 md:grid-cols-2">
        {PILLARS.map((pillar, index) => {
          const Visual = VISUALS[pillar.id]
          const wide = pillar.id === 'platform'
          return (
            <Reveal key={pillar.id} delay={(index % 2) * 80} className={`h-full ${wide ? 'md:col-span-2' : ''}`}>
              <GlassCard
                interactive
                data-tone={TONES[pillar.id]}
                className={`h-full p-5 sm:p-7 ${
                  wide ? 'grid gap-7 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12' : 'flex flex-col gap-7'
                }`}
              >
                {wide ? (
                  <>
                    <PillarText pillar={pillar} />
                    <Visual />
                  </>
                ) : (
                  <>
                    <Visual />
                    <PillarText pillar={pillar} />
                  </>
                )}
              </GlassCard>
            </Reveal>
          )
        })}
      </Swipe>
    </section>
  )
}
