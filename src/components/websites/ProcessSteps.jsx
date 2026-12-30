import { PROCESS, PROCESS_INTRO } from '../../data/websites'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Swipe from '../ui/Swipe'

export default function ProcessSteps() {
  return (
    <section id="metodo" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
      <Reveal>
        <SectionHeading {...PROCESS_INTRO} />
      </Reveal>
      <Swipe as="ol" label="I quattro passaggi" className="grid gap-4 md:grid-cols-2">
        {PROCESS.map((step, index) => (
          <Reveal
            as="li"
            key={step.title}
            delay={(index % 2) * 80}
            className="flex flex-col rounded-xl border border-line bg-surface p-6 sm:p-8"
          >
            <div className="flex items-baseline gap-4">
              <span className="text-[34px] font-medium leading-none tracking-[-0.05em] tabular-nums text-accent sm:text-[42px]">
                {index + 1}
              </span>
              <h3 className="text-[20px] font-medium tracking-[-0.03em] text-ink sm:text-[24px]">{step.title}</h3>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{step.body}</p>
            <p className="mt-auto pt-6 text-[14px] leading-relaxed text-ink">
              <span className="text-muted">Alla fine hai: </span>
              {step.result}
            </p>
          </Reveal>
        ))}
      </Swipe>
    </section>
  )
}
