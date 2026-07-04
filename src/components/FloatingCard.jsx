import { motion, useReducedMotion } from 'framer-motion'

/**
 * Generic floating-glass shell. The gradient border reads as a beveled edge
 * catching light, and the `beam` behind it visually tethers the card back
 * to the laptop screen it appears to be emitted from.
 *
 * Entrance (opacity/scale/arrival) lives on the outer motion.div. The
 * continuous float + rotation wobble lives on an inner motion.div so the
 * two animations never fight over the `transform` property — and each
 * card gets its own duration/range/phase so nothing ever reads as synced.
 * The wobble loop is skipped entirely when the user prefers reduced motion.
 */
export default function FloatingCard({
  children,
  className = '',
  style = {},
  depth = 1,
  delay = 0,
  rotate = 0,
  floatDuration = 9,
  floatRange = 12,
  rotateRange = 1.4,
  beamPosition = 'top-0 left-0',
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: shouldReduceMotion ? 0.5 : 1, ease: [0.16, 1, 0.3, 1], delay }}
      style={{
        ...style,
        boxShadow: `0 4px 0 rgba(255,255,255,0.03) inset, 0 ${34 + depth * 8}px ${70 + depth * 10}px -22px rgba(0,0,0,${
          0.6 + depth * 0.05
        }), 0 0 ${26 + depth * 7}px -12px rgba(224,190,121,${0.15 + depth * 0.04})`,
      }}
      className={`absolute rounded-[18px] border border-white/[0.12] bg-gradient-to-br from-white/[0.09] to-white/[0.03] backdrop-blur-2xl ${className}`}
    >
      <motion.div
        initial={{ y: 0, rotate }}
        animate={
          shouldReduceMotion
            ? { rotate }
            : {
                y: [0, -floatRange, 0, floatRange * 0.45, 0],
                rotate: [rotate, rotate + rotateRange, rotate - rotateRange * 0.6, rotate - rotateRange, rotate],
              }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: floatDuration, delay: delay + 0.4, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{ willChange: shouldReduceMotion ? undefined : 'transform' }}
        className="relative"
      >
        {/* Soft gold light bleeding from the edge nearest the screen — the "emission" cue */}
        <div
          className={`absolute w-28 h-28 pointer-events-none -z-10 opacity-60 blur-[18px] rounded-full bg-[radial-gradient(ellipse,rgba(224,190,121,0.4),transparent_70%)] ${beamPosition}`}
        />
        {children}
      </motion.div>
    </motion.div>
  )
}
