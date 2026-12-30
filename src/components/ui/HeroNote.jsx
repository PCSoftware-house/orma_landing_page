// Ogni voce resta intera: su telefono si va a capo tra una e l'altra, mai a metà.
export default function HeroNote({ items }) {
  return (
    <ul className="mt-5 flex max-w-xl flex-wrap justify-center gap-x-4 gap-y-1 text-[12px] text-faint">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2 whitespace-nowrap">
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-spark" />
          {item}
        </li>
      ))}
    </ul>
  )
}
