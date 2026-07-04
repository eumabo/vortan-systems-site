/**
 * Small uppercase mono label with a pulsing gold dot — the same eyebrow
 * pattern used above Hero's headline ("Sistema de gestão para oficinas"),
 * reused across every section so the page reads as one continuous system.
 */
export default function Eyebrow({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 pl-2.5 pr-3.5 py-[7px] rounded-full border border-gold-300/20 bg-gradient-to-b from-gold-300/[0.08] to-gold-300/[0.02] ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-gold-300 shadow-[0_0_8px_1px_rgba(255,204,51,0.7)]" />
      <span className="text-[11px] tracking-[0.06em] uppercase text-gold-100 font-mono">{children}</span>
    </span>
  )
}
