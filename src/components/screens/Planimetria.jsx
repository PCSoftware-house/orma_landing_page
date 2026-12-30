import { useState } from 'react'
import FloorPlan from '../floor/FloorPlan'

const PHONE_HEIGHT = 420

// Sotto lg la pianta intera sarebbe illeggibile: si mostra una sala alla volta, a misura di dito.
function RoomPlan({ data }) {
  const rooms = [...data.zones].sort((a, b) => a.name.localeCompare(b.name, 'it')).reverse()
  const [roomId, setRoomId] = useState(rooms[0].id)
  const room = rooms.find((zone) => zone.id === roomId)
  const width = Math.round((PHONE_HEIGHT * room.width) / room.height)

  return (
    <div className="lg:hidden">
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-os-line p-2">
        {rooms.map((zone) => (
          <button
            key={zone.id}
            type="button"
            aria-pressed={zone.id === roomId}
            onClick={() => setRoomId(zone.id)}
            className={`h-11 shrink-0 rounded-lg px-3.5 text-[13px] font-medium transition-colors ${
              zone.id === roomId ? 'bg-os-high text-os-text' : 'text-os-secondary'
            }`}
          >
            {zone.name}
          </button>
        ))}
      </div>
      <div key={roomId} className="no-scrollbar overflow-x-auto">
        <div className="min-w-full" style={{ width, height: PHONE_HEIGHT }}>
          <FloorPlan
            zones={[{ ...room, name: '', pos_x: 16, pos_y: 16 }]}
            tables={data.tables.filter((table) => table.zone_id === roomId)}
            reservations={data.reservations}
          />
        </div>
      </div>
    </div>
  )
}

export default function Planimetria({ data }) {
  return (
    <div data-screen="planimetria" className="relative h-full overflow-hidden bg-[#0E0E11]">
      <RoomPlan data={data} />
      <div className="hidden lg:block">
        <div className="absolute inset-x-0 bottom-16 top-14">
          <FloorPlan zones={data.zones} tables={data.tables} reservations={data.reservations} />
        </div>
        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-1 rounded-[10px] border border-os-line bg-os-low/90 p-1.5 shadow-lg">
          <span className="px-2.5 py-1.5 text-[12px] text-os-secondary">Modifica planimetria</span>
          <span className="px-2.5 py-1.5 text-[12px] font-bold tracking-[0.06em] text-os-text">
            RICENTRA VISTA
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-4 left-4 flex gap-1.5 rounded-[10px] border border-os-line bg-os-low/90 p-1.5 shadow-lg">
          {data.zones.map((zone) => (
            <span
              key={zone.id}
              className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-os-secondary"
            >
              {zone.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
