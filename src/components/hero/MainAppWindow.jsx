import { useState } from 'react'
import {
  BarChart3,
  Calendar,
  CreditCard,
  LayoutGrid,
  Receipt,
  Search,
  UtensilsCrossed,
} from 'lucide-react'
import datasetJson from '../../data/mock_dataset.json'
import WindowHeader from '../ui/WindowHeader'
import AnalyticsScreen from '../screens/AnalyticsScreen'
import Comande from '../screens/Comande'
import MenuScreen from '../screens/MenuScreen'
import Planimetria from '../screens/Planimetria'
import Prenotazioni from '../screens/Prenotazioni'
import Registratore from '../screens/Registratore'

const TABS = [
  { id: 'registratore', label: 'Registratore', short: 'Cassa', icon: CreditCard },
  { id: 'comande', label: 'Comande', short: 'Comande', icon: Receipt },
  { id: 'planimetria', label: 'Planimetria', short: 'Sala', icon: LayoutGrid },
  { id: 'prenotazioni', label: 'Prenotazioni', short: 'Prenota', icon: Calendar },
  { id: 'menu', label: 'Menu', short: 'Menu', icon: UtensilsCrossed },
  { id: 'analytics', label: 'Analytics', short: 'Dati', icon: BarChart3 },
]

function CommandBar() {
  return (
    <button
      type="button"
      className="flex h-7 w-full items-center gap-2 rounded-md border border-line bg-canvas/80 px-2.5 text-[12px] text-faint transition hover:border-white/15 hover:text-muted"
    >
      <Search size={13} strokeWidth={1.5} />
      <span className="flex-1 truncate text-left">Cerca o esegui un comando…</span>
      <kbd className="hidden rounded border border-line bg-elevate px-1.5 py-0.5 text-[10px] text-muted sm:inline">
        ⌘K
      </kbd>
    </button>
  )
}

function WindowSidebar({ activeTab, onTab, tenant }) {
  return (
    <aside className="hidden w-[200px] lg:flex shrink-0 flex-col border-r border-os-line bg-os-low">
      <div className="border-b border-os-line px-3 py-3">
        <p className="text-[14px] font-bold leading-none text-os-text">Orma</p>
        <p className="mt-1 text-[12px] text-os-secondary">{tenant}</p>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-2" aria-label="Orma">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onTab(tab.id)}
              className={`flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-[13px] transition-colors duration-150 ${
                active
                  ? 'bg-os-high font-bold text-os-accent'
                  : 'font-medium text-os-secondary hover:bg-os-surface'
              }`}
            >
              <Icon
                size={16}
                strokeWidth={1.75}
                className={active ? 'text-os-accent' : 'text-os-secondary'}
              />
              <span className="truncate">{tab.label}</span>
            </button>
          )
        })}
      </nav>
      <div className="border-t border-os-line px-3 py-3">
        <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-os-muted">Operatore</p>
        <p className="mt-1 truncate text-[13px] font-bold text-os-text">Giulia (Cassa)</p>
      </div>
    </aside>
  )
}

// Sotto lg la barra laterale diventa una fila di schede e la schermata prende la sua altezza
// naturale: niente scorrimento interno che blocchi quello della pagina.
function MobileTabs({ activeTab, onTab }) {
  return (
    <nav className="grid grid-cols-6 gap-0.5 border-b border-os-line bg-os-low p-1 lg:hidden" aria-label="Schermate di Orma">
      {TABS.map((tab) => {
        const Icon = tab.icon
        const active = activeTab === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            aria-label={tab.label}
            aria-current={active ? 'page' : undefined}
            onClick={() => onTab(tab.id)}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg py-2 text-[10px] leading-none tracking-[-0.02em] min-[360px]:text-[11px] transition-colors duration-150 ${
              active ? 'bg-os-high font-semibold text-os-text' : 'font-medium text-os-secondary'
            }`}
          >
            <Icon size={18} strokeWidth={1.75} aria-hidden="true" className={active ? 'text-os-accent' : ''} />
            {tab.short}
          </button>
        )
      })}
    </nav>
  )
}

export default function MainAppWindow() {
  const [data] = useState(datasetJson)
  const [activeTab, setActiveTab] = useState('analytics')

  return (
    <div data-tone="demo" className="relative overflow-hidden rounded-xl border border-line bg-os-bg shadow-window">
      <div className="hidden lg:block">
        <WindowHeader center={<CommandBar />} />
      </div>
      <div className="lg:hidden">
        <WindowHeader title={`Orma · ${data.tenant_name}`} />
      </div>
      <MobileTabs activeTab={activeTab} onTab={setActiveTab} />
      <div className="min-h-[480px] lg:h-[640px] lg:overflow-auto">
        <div className="flex h-full lg:min-h-[640px] lg:min-w-[960px]">
          <WindowSidebar activeTab={activeTab} onTab={setActiveTab} tenant={data.tenant_name} />
          <div className="min-w-0 flex-1">
            <div key={activeTab} className="h-full">
              {activeTab === 'registratore' ? <Registratore data={data} /> : null}
              {activeTab === 'comande' ? <Comande data={data} /> : null}
              {activeTab === 'planimetria' ? <Planimetria data={data} /> : null}
              {activeTab === 'prenotazioni' ? <Prenotazioni data={data} /> : null}
              {activeTab === 'menu' ? <MenuScreen data={data} /> : null}
              {activeTab === 'analytics' ? <AnalyticsScreen data={data} /> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
