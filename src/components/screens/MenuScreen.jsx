import { useState } from 'react'
import { euro } from '../../data/venue'

export default function MenuScreen({ data }) {
  const categories = [...data.menu.categories].sort((a, b) => a.display_order - b.display_order)
  const [filter, setFilter] = useState('TUTTI')
  const visible = filter === 'TUTTI' ? categories : categories.filter((category) => category.name === filter)

  return (
    <div data-screen="menu" className="flex h-full flex-col">
      <header className="border-b border-os-line px-4 py-3 lg:px-5 lg:py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-semibold tracking-[0.12em] text-os-secondary">MENU</h2>
          <span className="text-[18px] font-extrabold leading-none text-os-reservation">+</span>
        </div>
        <div className="no-scrollbar -mx-1 mt-2 flex gap-1 overflow-x-auto lg:mx-0 lg:mt-3 lg:gap-2">
          {['TUTTI', ...categories.map((category) => category.name)].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
              className={`shrink-0 min-h-11 rounded-full px-3.5 py-1 text-[12px] lg:min-h-0 lg:px-3 font-bold tracking-[0.08em] ${
                name === filter ? 'bg-os-high text-os-text' : 'text-os-secondary'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </header>
      <div className="min-h-0 flex-1 space-y-3 overflow-auto p-3 lg:p-4">
        {visible.map((category) => (
          <section key={category.id} className="overflow-hidden border border-os-line">
            <div className="flex h-11 items-center bg-os-low px-4">
              <span className="text-[12px] font-bold tracking-[0.12em] text-os-secondary">
                {category.name}
              </span>
            </div>
            {category.items.map((item) => (
              <div
                key={item.id}
                className="flex h-[52px] items-center gap-3 border-t border-os-line bg-[#1C1C20] px-4"
              >
                <span
                  className={`min-w-0 flex-1 truncate text-[14px] font-semibold ${
                    item.is_available ? 'text-os-text' : 'text-os-secondary line-through'
                  }`}
                >
                  {item.name}
                </span>
                {item.is_available ? null : (
                  <span className="rounded border border-os-cancelled/70 bg-os-cancelled/15 px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide text-os-cancelled">
                    ESAURITO
                  </span>
                )}
                <span className="w-16 text-right text-[14px] tabular-nums text-os-secondary">
                  {euro(item.price)}
                </span>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
