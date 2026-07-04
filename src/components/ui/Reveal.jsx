import { motion, useReducedMotion } from 'framer-motion'

/**
 * Scroll-triggered entrance used by every section below the fold. Mirrors
 * the easing/duration language established in Hero.jsx (the 0.16,1,0.3,1
 * "arrival" curve) so nothing below reads as a different hand than the
 * approved Hero. Fires once, a little before the element is fully in view,
 * and collapses to a quick fade under prefers-reduced-motion.
 */
export default function Reveal({
  children,
  as: Component = motion.div,
  className = '',
  y = 28,
  delay = 0,
  duration = 0.9,
  once = true,
  amount = 0.25,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Component
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration: shouldReduceMotion ? 0.3 : duration,
        ease: [0.16, 1, 0.3, 1],
        delay: shouldReduceMotion ? 0 : delay,
      }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  )
}
