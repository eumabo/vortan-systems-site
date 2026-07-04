import Reveal from '../ui/Reveal'
import Eyebrow from '../ui/Eyebrow'
import { howItWorks } from '../../data/siteContent'

function StepNumber({ n }) {
  return (
    <span className="relative shrink-0 w-11 h-11 rounded-full flex items-center justify-center font-display font-bold text-[14px] text-[#241804] bg-gold-metal shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_-4px_10px_rgba(0,0,0,0.18)_inset,0_10px_24px_-8px_rgba(217,149,0,0.55)]">
      {String(n).padStart(2, '0')}
    </span>
  )
}

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-panel py-32 lg:py-40 border-t border-white/[0.06]">
      <div className="relative max-w-[1360px] mx-auto px-8 lg:px-14 grid lg:grid-cols-[0.8fr_1.2fr] gap-16 lg:gap-10">
        <div className="lg:sticky lg:top-32 lg:self-start max-w-md">
          <Reveal>
            <Eyebrow>{howItWorks.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-8 font-display font-semibold leading-[1.1] tracking-[-0.01em] text-smoke-100 text-[clamp(28px,4vw,42px)]">
              {howItWorks.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
        </div>

        <div className="relative">
          {/* Connecting line — quiet gold gradient, echoes the divider used inside cards elsewhere */}
          <div className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-gold-500/40 via-gold-300/15 to-transparent" aria-hidden="true" />

          <div className="flex flex-col gap-10">
            {howItWorks.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05} y={20} className="relative flex gap-6">
                <StepNumber n={i + 1} />
                <div className="pt-2">
                  <h3 className="font-display font-semibold text-smoke-100 text-[17px] tracking-[-0.005em]">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-smoke-500 max-w-md">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
