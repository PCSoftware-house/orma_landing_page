import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { HERO } from '../../data/websites'
import Eyebrow from '../ui/Eyebrow'
import HeroNote from '../ui/HeroNote'

export default function WebsitesHero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pb-28 sm:pt-44">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <Eyebrow>{HERO.eyebrow}</Eyebrow>
        <h1 className="text-ink mt-6 text-balance pb-2 text-[2.125rem] font-medium leading-[1.15] tracking-[-0.045em] sm:text-5xl lg:text-[3.25rem]">
          {HERO.titleLines[0]}
          <br />
          {HERO.titleLines[1]}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
          {HERO.body}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <Link to="/websites#contatti" className="btn-primary group !h-10 !px-4">
            Richiedi un preventivo
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="transition group-hover:translate-x-0.5"
            />
          </Link>
          <Link to="/websites#lavori" className="btn-secondary !h-10 !px-4">
            Guarda i lavori
          </Link>
        </div>
        <HeroNote items={HERO.notes} />
      </div>
    </section>
  )
}
