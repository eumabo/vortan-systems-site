import { useRef } from 'react'
import Reveal from '../ui/Reveal'
import Eyebrow from '../ui/Eyebrow'
import { GoldButton } from '../ui/Buttons'
import GoldParticles from '../GoldParticles'
import Notebook from '../Notebook'
import { solutions } from '../../data/siteContent'

function ProductVisual() {
  const containerRef = useRef(null)
  return (
    <div ref={containerRef} className="relative w-full py-6" aria-hidden="true">
      <GoldParticles className="scale-110 opacity-70" />
      <Notebook containerRef={containerRef} />
    </div>
  )
}

function ComingSoonRow() {
  return (
    <div className="mt-20 pt-10 border-t border-white/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <p className="text-[11px] font-mono tracking-[0.08em] uppercase text-smoke-500">{solutions.comingSoon}</p>
      <div className="flex gap-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="w-11 h-11 rounded-[12px] border border-dashed border-white/[0.12] bg-white/[0.015] flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/[0.18]" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Solutions() {
  return (
    <section id="solucoes" className="relative overflow-hidden bg-void py-32 lg:py-40 border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_900px_500px_at_82%_20%,rgba(255,204,51,0.07),transparent_60%)] pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-[1360px] mx-auto px-8 lg:px-14">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>{solutions.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-8 font-display font-bold uppercase leading-[1.02] tracking-[-0.02em] text-smoke-100 text-[clamp(30px,4.6vw,52px)]">
              {solutions.heading.map((line, i) => (
                <span key={line} className={`block ${i === solutions.heading.length - 1 ? 'text-gold-metal' : ''}`}>
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 text-[16px] leading-[1.75] text-smoke-300 max-w-[480px]">{solutions.paragraph}</p>
          </Reveal>
        </div>

        <div id="vortan-oficina" className="mt-20 grid lg:grid-cols-[0.95fr_1.05fr] gap-14 lg:gap-6 items-center scroll-mt-28">
          <Reveal delay={0.1} className="order-2 lg:order-1">
            <ProductVisual />
          </Reveal>

          <Reveal delay={0.05} className="order-1 lg:order-2 max-w-lg">
            <p className="text-[11px] font-mono tracking-[0.1em] uppercase text-gold-300 mb-3">{solutions.product.tagline}</p>
            <h3 className="font-display font-semibold text-smoke-100 text-[clamp(24px,3vw,34px)] tracking-[-0.01em]">
              {solutions.product.name}
            </h3>
            <p className="mt-5 text-[15.5px] leading-[1.75] text-smoke-300">{solutions.product.description}</p>

            <ul className="mt-8 flex flex-col gap-3.5">
              {solutions.product.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[13.5px] text-smoke-100">
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="shrink-0" aria-hidden="true">
                    <circle cx="7.5" cy="7.5" r="7" stroke="#D99500" strokeWidth="1" />
                    <path d="M4.6 7.7 6.4 9.5 10.4 5.5" stroke="#FFCC33" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <GoldButton className="mt-10" href="#vortan-oficina">{solutions.product.cta}</GoldButton>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ComingSoonRow />
        </Reveal>
      </div>
    </section>
  )
}
