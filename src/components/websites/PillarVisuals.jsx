import { MessageCircle } from 'lucide-react'

// Illustrazioni decorative delle schede "Cosa realizziamo": solo CSS, nascoste agli screen reader.
// Nella fila del telefono le schede sono alte uguali: la figura prende lo spazio che avanza.
const frame =
  'relative h-52 overflow-hidden rounded-xl border border-line bg-canvas max-md:h-auto max-md:min-h-52 max-md:flex-1 sm:h-60'

const Line = ({ className = '' }) => <span className={`block rounded-full bg-ink/15 ${className}`} />

export function DesignVisual() {
  return (
    <div aria-hidden="true" className={`${frame} grid grid-cols-[1.1fr_1fr] gap-3 p-4 sm:p-5`}>
      <div className="flex flex-col justify-between rounded-lg border border-line bg-elevate p-4">
        <span className="text-[3.5rem] font-medium leading-none tracking-[-0.06em] text-ink sm:text-[4.5rem]">Aa</span>
        <span className="space-y-2">
          <Line className="h-1.5 w-4/5" />
          <Line className="h-1.5 w-3/5" />
        </span>
      </div>
      <div className="grid grid-rows-[1fr_1fr_auto] gap-3">
        <span className="rounded-lg bg-accent" />
        <span className="grid grid-cols-3 gap-2">
          <span className="rounded-lg bg-ink" />
          <span className="rounded-lg bg-spark" />
          <span className="rounded-lg bg-muted" />
        </span>
        <span className="flex h-9 items-center justify-center rounded-lg border border-ink/25 text-[12px] font-medium text-ink">
          Il tuo stile
        </span>
      </div>
    </div>
  )
}

export function PerformanceVisual() {
  return (
    <div aria-hidden="true" className={frame}>
      <div className="absolute left-5 right-16 top-6 h-full rounded-t-xl border border-line bg-elevate p-4 sm:right-24">
        <Line className="h-2 w-16" />
        <span className="mt-5 block h-16 rounded-lg bg-accent/80 sm:h-20" />
        <span className="mt-4 grid grid-cols-3 gap-2">
          <span className="h-14 rounded-md bg-ink/10" />
          <span className="h-14 rounded-md bg-ink/10" />
          <span className="h-14 rounded-md bg-ink/10" />
        </span>
      </div>
      <div className="absolute -bottom-6 right-5 h-48 w-24 rounded-2xl border border-ink/25 bg-surface p-2.5 shadow-window sm:h-52 sm:w-28">
        <span className="mx-auto block h-1 w-8 rounded-full bg-ink/25" />
        <span className="mt-3 block h-14 rounded-lg bg-spark" />
        <span className="mt-3 block space-y-2">
          <Line className="h-1.5 w-full" />
          <Line className="h-1.5 w-2/3" />
        </span>
        <span className="mt-3 block h-6 rounded-md bg-accent/80" />
      </div>
    </div>
  )
}

const DAYS = Array.from({ length: 21 }, (_, index) => index + 1)

export function PlatformVisual() {
  return (
    <div
      aria-hidden="true"
      className="grid gap-3 rounded-xl border border-line bg-canvas p-4 max-md:order-first sm:grid-cols-[1.2fr_1fr] sm:p-5"
    >
      <div className="rounded-lg border border-line bg-elevate p-4">
        <span className="text-[12px] font-medium text-ink">Scegli le date</span>
        <span className="mt-3 grid grid-cols-7 gap-1">
          {DAYS.map((day) => {
            const edge = day === 10 || day === 13
            const inside = day > 10 && day < 13
            return (
              <span
                key={day}
                className={`flex h-7 items-center justify-center rounded-md text-[11px] tabular-nums ${
                  edge ? 'bg-accent font-semibold text-on-accent' : inside ? 'bg-accent/20 text-ink' : 'text-muted'
                }`}
              >
                {day}
              </span>
            )
          })}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex-1 rounded-lg border border-line bg-elevate p-4 max-sm:flex max-sm:items-center max-sm:justify-between max-sm:py-3">
          <span className="text-[12px] text-muted">Il tuo preventivo</span>
          <span className="mt-1 block text-[24px] font-medium tracking-[-0.03em] text-ink max-sm:mt-0 max-sm:text-[16px]">3 notti</span>
          <span className="mt-1 block text-[12px] text-muted max-sm:hidden">Totale calcolato subito</span>
        </div>
        <span className="flex h-11 items-center justify-center gap-2 rounded-lg bg-accent text-[13px] font-semibold text-on-accent">
          <MessageCircle size={15} strokeWidth={2} />
          Invia la richiesta
        </span>
      </div>
    </div>
  )
}
