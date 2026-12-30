export default function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-3 py-1 text-[12px] font-medium text-ink">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-spark" />
      {children}
    </span>
  )
}
