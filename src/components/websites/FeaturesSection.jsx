import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { FEATURES, FEATURES_INTRO, FEATURES_NOTE } from '../../data/websites'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Swipe from '../ui/Swipe'

export default function FeaturesSection() {
  return (
    <section id="funzioni" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
      <Reveal>
        <SectionHeading {...FEATURES_INTRO} />
      </Reveal>
      <Reveal className="md:overflow-hidden md:rounded-2xl md:border md:border-line md:bg-line">
        <Swipe as="ul" label="Le funzioni disponibili" className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-xl border border-line bg-surface p-6 sm:p-8 md:rounded-none md:border-0">
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
              <h3 className="mt-5 text-[17px] font-medium tracking-[-0.02em] text-ink">{title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted sm:text-[15px]">{body}</p>
            </li>
          ))}
        </Swipe>
        <div className="mt-6 flex flex-col items-start gap-4 rounded-xl border border-line bg-surface p-6 md:mt-px md:rounded-none md:border-0 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-xl text-[15px] leading-relaxed text-muted">{FEATURES_NOTE}</p>
          <Link to="/websites#contatti" className="btn-secondary group shrink-0">
            Raccontaci la tua idea
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
