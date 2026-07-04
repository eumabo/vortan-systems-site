import { motion, useReducedMotion } from 'framer-motion'
import { nav, hero } from '../data/heroContent'

function Logo() {
  return (
    <a href="#" className="flex items-center group">
      <img
        src="/vortan-systems-logo.png"
        alt="Vortan Systems"
        className="h-14 sm:h-16 w-auto object-contain"
      />
    </a>
  )
}

export default function Header() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: shouldReduceMotion ? 0 : 0.25 }}
      className="fixed top-0 inset-x-0 z-50 bg-void/50 backdrop-blur-2xl [backdrop-filter:blur(16px)_saturate(140%)] border-b border-white/[0.06]"
    >
      <div className="max-w-[1360px] mx-auto px-8 lg:px-14 h-[92px] flex items-center justify-between">
        <Logo />

        <nav className="hidden md:flex items-center gap-11">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative text-[13px] font-medium tracking-wide text-smoke-300 hover:text-smoke-100 transition-colors duration-300 group"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold-500 to-gold-100 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            </a>
          ))}
        </nav>

        <a
          href="#vortan-oficina"
          className="relative rounded-full px-[22px] py-[11px] text-[13px] font-semibold text-[#241804] bg-gold-metal
            shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_-6px_12px_rgba(0,0,0,0.18)_inset,0_12px_30px_-8px_rgba(217,149,0,0.55)]
            transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
            hover:-translate-y-px hover:scale-[1.015]
            hover:shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_-6px_12px_rgba(0,0,0,0.16)_inset,0_16px_38px_-8px_rgba(217,149,0,0.7)]"
        >
          {hero.headerCta}
        </a>
      </div>
    </motion.header>
  )
}
