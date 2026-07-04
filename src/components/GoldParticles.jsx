const PARTICLES = Array.from({ length: 18 }).map((_, i) => ({
  id: i,
  size: 1 + Math.random() * 2.2,
  top: Math.random() * 100,
  left: Math.random() * 100,
  duration: 5 + Math.random() * 6,
  delay: Math.random() * 6,
}))

/**
 * Purely decorative ambient particles. Rendered once (stable random seed per
 * mount) and animated with CSS only — no JS ticking, no canvas, no WebGL —
 * so it costs nothing on the main thread and stays at 60fps.
 */
export default function GoldParticles({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-gold-300 animate-sparkle"
          style={{
            width: p.size,
            height: p.size,
            top: `${p.top}%`,
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: '0 0 6px 1px rgba(201,162,76,0.6)',
          }}
        />
      ))}
    </div>
  )
}
