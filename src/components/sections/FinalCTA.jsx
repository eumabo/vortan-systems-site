import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { GoldButton, GhostButton } from '../ui/Buttons'
import GoldParticles from '../GoldParticles'
import { finalCta } from '../../data/siteContent'

export default function FinalCTA() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-void py-28 lg:py-32">
      <div className="max-w-[1360px] mx-auto px-8 lg:px-14">
        <Reveal>
          <div className="relative grain overflow-hidden rounded-[28px] border border-gold-300/20 bg-[linear-gradient(155deg,#0d0d0e_0%,#0a0a0b_60%,#050505_100%)] px-8 py-20 lg:py-28 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_900px_500px_at_50%_0%,rgba(255,204,51,0.14),transparent_60%)] pointer-events-none" aria-hidden="true" />
            <GoldParticles className="opacity-60" />

            <motion.div
              className="absolute -inset-x-20 top-1/2 h-px bg-gold-line"
              style={{ transformOrigin: 'center' }}
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 0.5 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: shouldReduceMotion ? 0.3 : 1.4, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            />

            <div className="relative max-w-2xl mx-auto">
              <h2 className="font-display font-bold uppercase leading-[1.05] tracking-[-0.02em] text-smoke-100 text-[clamp(28px,5vw,50px)]">
                {finalCta.title.map((line, i) => (
                  <span key={line} className={`block ${i === finalCta.title.length - 1 ? 'text-gold-metal' : ''}`}>
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-smoke-300 max-w-xl mx-auto">{finalCta.paragraph}</p>

              <div className="mt-11 flex flex-col sm:flex-row items-center justify-center gap-4">
                <GoldButton size="lg" href="#vortan-oficina">{finalCta.primaryCta}</GoldButton>
                <GhostButton size="lg" href="https://wa.me/5527996126147?text=Ol%C3%A1%2C%20quero%20falar%20com%20a%20Vortan%20sobre%20a%20Vortan%20Oficina." target="_blank">{finalCta.secondaryCta}</GhostButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
