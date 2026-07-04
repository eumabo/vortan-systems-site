import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import DashboardScreen from './DashboardScreen'

// Resting "product shot" angle — a slight 3/4 view, like a studio photograph,
// rather than a flat frontal screen. Mouse movement adds a delta on top of this.
const REST_X = 6
const REST_Y = -8

/**
 * The laptop tilts subtly toward the cursor. Everything here is driven by
 * Framer Motion values (rotateX/rotateY/specular position), never by React
 * state — mousemove can fire dozens of times per second, and routing that
 * through setState would re-render the component on every pixel. Motion
 * values update the DOM directly via transform/style, skipping React's
 * render cycle entirely, which keeps this smooth at 60fps.
 */
export default function Notebook({ containerRef }) {
  const shouldReduceMotion = useReducedMotion()

  const rotateX = useMotionValue(REST_X)
  const rotateY = useMotionValue(REST_Y)
  const springX = useSpring(rotateX, { stiffness: 55, damping: 16, mass: 0.6 })
  const springY = useSpring(rotateY, { stiffness: 55, damping: 16, mass: 0.6 })
  const glowLeftPct = useTransform(springY, [REST_Y - 14, REST_Y + 14], [30, 70])
  const glowLeft = useTransform(glowLeftPct, (v) => `${v}%`)

  // Specular sheen position — also a spring, so the highlight eases with the
  // same weight as the tilt instead of snapping to the cursor.
  const specularX = useMotionValue(0)
  const specularSpring = useSpring(specularX, { stiffness: 60, damping: 18, mass: 0.5 })
  const specularTransform = useTransform(specularSpring, (v) => `rotate(12deg) translateX(${v}%)`)

  function handleMouseMove(e) {
    if (shouldReduceMotion) return
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rotateY.set(REST_Y + px * 14)
    rotateX.set(REST_X - py * 10)
    specularX.set(px * 40)
  }

  function handleMouseLeave() {
    rotateX.set(REST_X)
    rotateY.set(REST_Y)
    specularX.set(0)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[600px] mx-auto [perspective:2400px]"
    >
      <motion.div
        style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d', willChange: 'transform' }}
        initial={{ opacity: 0, y: 50, scale: 0.94, rotateX: REST_X + 8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: shouldReduceMotion ? 0.6 : 1.2, ease: [0.16, 1, 0.3, 1], delay: shouldReduceMotion ? 0.3 : 1.35 }}
        className="relative"
      >
        {/* Warm ambient glow behind the machine, tracks the tilt very subtly */}
        <motion.div
          style={{ left: glowLeft }}
          className="absolute bottom-[-6%] w-[80%] h-[40%] -translate-x-1/2 rounded-full bg-gold-500/[0.16] blur-[30px] pointer-events-none -z-10"
        />
        {/* Secondary, wider halo — breathes almost imperceptibly for a "powered on" feel */}
        <motion.div
          style={{ left: glowLeft }}
          className="absolute bottom-[-14%] w-[105%] h-[55%] -translate-x-1/2 rounded-full bg-gold-300/[0.06] blur-[60px] pointer-events-none -z-10"
          initial={{ opacity: 0.5 }}
          animate={shouldReduceMotion ? { opacity: 0.5 } : { opacity: [0.4, 0.7, 0.4] }}
          transition={shouldReduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2.2 }}
        />

        {/* Screen lid */}
        <div
          className="relative mx-auto rounded-t-[15px] rounded-b-[4px] p-[9px]
            bg-[linear-gradient(155deg,#232326_0%,#131315_42%,#080809_100%)]
            shadow-[inset_0_1.5px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(0,0,0,0.6),inset_1px_0_0_rgba(255,255,255,0.04),inset_-1px_0_0_rgba(0,0,0,0.4)]"
          style={{ aspectRatio: '16 / 10.2' }}
        >
          {/* Camera */}
          <div className="absolute top-[3.5px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_0_3px_1px_rgba(120,150,255,0.15)]" />

          {/* Faint gold edge reflection along the top of the lid — reads as a bevel catching key light */}
          <div className="absolute top-0 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-gold-200/40 to-transparent pointer-events-none" />

          <div className="relative w-full h-full rounded-[4px] overflow-hidden shadow-[0_0_0_1px_rgba(0,0,0,0.7)]">
            <DashboardScreen />

            {/* Moving specular sheen — a soft diagonal light streak that follows the cursor */}
            <motion.div
              className="absolute -top-[40%] -left-[30%] w-[70%] h-[180%] pointer-events-none z-[6]"
              style={{
                background:
                  'linear-gradient(100deg, transparent 30%, rgba(255,255,255,0.09) 47%, rgba(255,246,222,0.13) 50%, rgba(255,255,255,0.09) 53%, transparent 70%)',
                transform: specularTransform,
                willChange: 'transform',
              }}
            />
            {/* Inner screen vignette for depth */}
            <div className="absolute inset-0 pointer-events-none z-[5] shadow-[inset_0_0_50px_6px_rgba(0,0,0,0.55)]" />
          </div>
        </div>

        {/* Hinge */}
        <div className="relative mx-auto h-[9px] w-[96%] bg-[linear-gradient(to_bottom,#0c0c0d,#040405)] rounded-b-[2px] shadow-[inset_0_1px_1px_rgba(0,0,0,0.8)]" />

        {/* Base / keyboard deck */}
        <div className="relative mx-auto h-[16px] w-full rounded-b-[12px] bg-[linear-gradient(170deg,#1b1b1d,#0c0c0d_55%,#050506)] shadow-[inset_0_1px_0_rgba(255,255,255,0.10),inset_0_-6px_10px_rgba(0,0,0,0.5)]">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[24%] h-[5px] rounded-b-[7px] bg-black/50 shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]" />
        </div>

        {/* Two-layer shadow system: a tight dark contact shadow, then a large soft ambient bounce */}
        <div className="mx-auto mt-[2px] h-[5px] w-[62%] rounded-full bg-[radial-gradient(ellipse,rgba(0,0,0,0.85),transparent_75%)] blur-[3px]" />
        <div className="mx-auto -mt-[2px] h-[60px] w-[88%] rounded-full bg-[radial-gradient(ellipse,rgba(0,0,0,0.55),transparent_70%)] blur-[22px]" />
      </motion.div>
    </div>
  )
}
