import { motion, useReducedMotion } from 'framer-motion'
import { hero } from '../data/heroContent'
import HeroVisual from './HeroVisual'

function buildLineVariants(shouldReduceMotion) {
  return {
    hidden: { opacity: 0, y: 34 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0.3 }
        : { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.55 + i * 0.1 },
    }),
  }
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const lineVariants = buildLineVariants(shouldReduceMotion)
  // Entrance timing collapses to near-instant when the user prefers reduced motion —
  // same content and order, just without the staggered choreography.
  const d = (value) => (shouldReduceMotion ? 0 : value)

  return (
    <section className="relative grain vignette overflow-hidden bg-void min-h-screen flex items-center pt-[84px]">
      {/* Step 1 of the entrance sequence: the studio itself fades up before anything else appears */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Studio lighting: a warm key light from top-center, a soft rim near the visual, and a dark floor falloff */}
        <div className="absolute inset-0 bg-radial-fade" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_1200px_800px_at_50%_120%,rgba(0,0,0,0.7),transparent_60%)]" />
      </motion.div>

      <div className="relative max-w-[1360px] mx-auto w-full px-8 lg:px-14 py-16 grid lg:grid-cols-[0.92fr_1.08fr] gap-[72px] lg:gap-6 items-center">
        {/* LEFT */}
        <div className="relative z-10 max-w-xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: d(0.4) }}
            className="inline-flex items-center gap-2.5 mb-[30px] pl-2.5 pr-3.5 py-[7px] rounded-full border border-gold-300/20 bg-gradient-to-b from-gold-300/[0.08] to-gold-300/[0.02]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold-300 shadow-[0_0_8px_1px_rgba(255,204,51,0.7)] animate-pulse" />
            <span className="text-[11px] tracking-[0.06em] uppercase text-gold-100 font-mono">Sistema de gestão para oficinas</span>
          </motion.div>

          <h1 className="font-display font-bold uppercase leading-[0.96] tracking-[-0.025em] text-smoke-100 text-[clamp(40px,6.6vw,74px)]">
            {hero.titleLines.map((line, i) => (
              <motion.span
                key={line}
                custom={i}
                variants={lineVariants}
                initial="hidden"
                animate="show"
                className={`block ${i === hero.titleLines.length - 1 ? 'text-gold-metal' : ''}`}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: d(1.05) }}
            className="mt-8 text-[17px] leading-[1.7] text-smoke-300 max-w-[440px]"
          >
            {hero.paragraph}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: d(1.2) }}
            className="mt-[42px] flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#vortan-oficina"
              className="inline-flex items-center justify-center rounded-full px-[26px] py-[15px] text-[13.5px] font-semibold text-[#241804] bg-gold-metal
                shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_-6px_12px_rgba(0,0,0,0.18)_inset,0_12px_30px_-8px_rgba(217,149,0,0.55)]
                transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
                hover:-translate-y-px hover:scale-[1.015]
                hover:shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_-6px_12px_rgba(0,0,0,0.16)_inset,0_16px_38px_-8px_rgba(217,149,0,0.7)]"
            >
              {hero.primaryCta}
            </a>
            <a
              href="https://wa.me/5527996126147?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20demonstra%C3%A7%C3%A3o%20da%20Vortan%20Oficina."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full px-[26px] py-[15px] text-[13.5px] font-medium text-smoke-100 border border-white/[0.14] bg-white/[0.02] hover:border-gold-300/55 hover:bg-white/[0.05] hover:-translate-y-px transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              {hero.secondaryCta}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: d(1.75) }}
            className="mt-14 flex flex-wrap items-center"
          >
            {hero.badges.map((badge, i) => (
              <span
                key={badge}
                className={`text-[11.5px] font-mono tracking-[0.03em] text-smoke-500 px-[18px] ${
                  i === 0 ? 'pl-0' : ''
                } ${i !== hero.badges.length - 1 ? 'border-r border-white/[0.08]' : 'pr-0'}`}
              >
                {badge}
              </span>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — purely decorative product mockup; the message lives in the copy on the left */}
        <div className="relative z-0" aria-hidden="true">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
