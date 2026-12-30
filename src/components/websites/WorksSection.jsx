import { ArrowUpRight } from 'lucide-react'
import { WORKS, WORKS_INTRO } from '../../data/websites'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Swipe from '../ui/Swipe'
import WindowHeader from '../ui/WindowHeader'

export default function WorksSection() {
  return (
    <section id="lavori" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
      <Reveal>
        <SectionHeading {...WORKS_INTRO} />
      </Reveal>
      <Swipe label="Siti realizzati" className="grid gap-4 md:grid-cols-2">
        {WORKS.map((work, index) => (
          <Reveal key={work.name} delay={index * 80} className="h-full">
            <GlassCard
              as="a"
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              interactive
              className="group flex h-full flex-col"
            >
              <WindowHeader dense />
              <div className="overflow-hidden border-b border-line">
                <img
                  src={work.preview}
                  alt={`Pagina iniziale del sito di ${work.name}`}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[8/5] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{work.sector}</p>
                <h3 className="mt-2 text-[20px] font-medium tracking-[-0.03em] text-ink">{work.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{work.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {work.highlights.map((item) => (
                    <li key={item} className="rounded-full border border-line bg-elevate px-2.5 py-1 text-[12px] text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[13px] font-medium text-muted transition group-hover:text-ink">
                  Visita il sito
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </Swipe>
    </section>
  )
}
