import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import Eyebrow from '../ui/Eyebrow'
import { iconMap } from '../ui/Icons'
import { showcase } from '../../data/siteContent'

/* Tiny representative preview per module — deliberately schematic (not a
 * literal screenshot) so it stays consistent with the Hero's mockup
 * language: soft glass panels, gold accents, quiet motion. */
function MiniPreview({ type }) {
  if (type === 'ordens') {
    return (
      <div className="flex flex-col gap-1.5">
        {['Em andamento', 'Aguardando peça', 'Concluído'].map((s, i) => (
          <div key={s} className="flex items-center justify-between rounded-md bg-white/[0.03] px-2.5 py-1.5">
            <span className="h-1.5 w-14 rounded-full bg-white/[0.14]" />
            <span
              className={`text-[7px] px-1.5 py-0.5 rounded-full ${
                i === 2 ? 'bg-gold-500/15 text-gold-300' : 'bg-white/[0.07] text-smoke-500'
              }`}
            >
              {s}
            </span>
          </div>
        ))}
      </div>
    )
  }
  if (type === 'clientes') {
    return (
      <div className="flex flex-col gap-2.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-gold-100/40 to-gold-700/40 shrink-0" />
            <span className="flex-1 flex flex-col gap-1">
              <span className="h-1.5 w-20 rounded-full bg-white/[0.16]" />
              <span className="h-1 w-14 rounded-full bg-white/[0.07]" />
            </span>
          </div>
        ))}
      </div>
    )
  }
  if (type === 'veiculos') {
    return (
      <div className="grid grid-cols-2 gap-2">
        {['Civic · 2022', 'Onix · 2021', 'HB20 · 2020', 'Corolla · 2023'].map((v) => (
          <div key={v} className="rounded-md bg-white/[0.03] px-2 py-2 text-[8px] text-smoke-500 border border-white/[0.05]">
            {v}
          </div>
        ))}
      </div>
    )
  }
  if (type === 'financeiro') {
    const heights = [40, 62, 48, 74, 58, 88]
    return (
      <div className="flex items-end gap-1.5 h-16">
        {heights.map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-full bg-gradient-to-t from-gold-700/50 to-gold-300"
            style={{ height: `${h}%`, opacity: 0.55 + (i / heights.length) * 0.45 }}
          />
        ))}
      </div>
    )
  }
  if (type === 'whatsapp') {
    return (
      <div className="flex flex-col gap-1.5">
        <div className="self-start max-w-[75%] rounded-[10px] rounded-bl-[3px] bg-white/[0.06] text-[8px] text-smoke-300 px-2.5 py-1.5">
          Meu carro já ficou pronto?
        </div>
        <div className="self-end max-w-[75%] rounded-[10px] rounded-br-[3px] bg-gradient-to-br from-gold-300/20 to-gold-300/10 text-[8px] text-smoke-100 px-2.5 py-1.5">
          Sim! Pode retirar até às 18h
        </div>
      </div>
    )
  }
  // relatorios
  return (
    <svg viewBox="0 0 120 40" className="w-full h-16" aria-hidden="true">
      <polyline
        points="0,30 20,26 40,28 60,14 80,18 100,6 120,10"
        fill="none"
        stroke="url(#showcase-spark)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="showcase-spark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8A672F" />
          <stop offset="100%" stopColor="#F3E3B8" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function ShowcaseCard({ item, index }) {
  const Icon = iconMap[item.icon]
  return (
    <Reveal delay={(index % 3) * 0.08} y={22} className="h-full">
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="group relative h-full rounded-[18px] border border-white/[0.08] bg-gradient-to-br from-white/[0.035] to-white/[0.01] p-6 overflow-hidden
          hover:border-gold-300/30 transition-colors duration-500"
      >
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gold-300/0 group-hover:bg-gold-300/[0.08] blur-2xl transition-all duration-700" aria-hidden="true" />

        <div className="relative flex items-center gap-3 mb-5">
          <span className="w-9 h-9 rounded-[10px] flex items-center justify-center bg-gradient-to-br from-gold-100/15 to-gold-700/10 border border-gold-300/20 text-gold-300">
            <Icon className="w-[17px] h-[17px]" />
          </span>
          <h3 className="font-display font-semibold text-smoke-100 text-[15px] tracking-[-0.005em]">{item.title}</h3>
        </div>

        <p className="relative text-[13px] leading-[1.65] text-smoke-500 mb-5">{item.description}</p>

        <div className="relative rounded-[11px] border border-white/[0.06] bg-black/20 p-3.5">
          <MiniPreview type={item.key} />
        </div>
      </motion.div>
    </Reveal>
  )
}

export default function SystemShowcase() {
  return (
    <section className="relative overflow-hidden bg-panel py-32 lg:py-40 border-t border-white/[0.06]">
      <div className="relative max-w-[1360px] mx-auto px-8 lg:px-14">
        <div className="max-w-2xl mb-16">
          <Reveal>
            <Eyebrow>{showcase.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-8 font-display font-semibold leading-[1.1] tracking-[-0.01em] text-smoke-100 text-[clamp(28px,4vw,42px)]">
              {showcase.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 text-[15.5px] leading-[1.7] text-smoke-300 max-w-[440px]">{showcase.paragraph}</p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {showcase.items.map((item, i) => (
            <ShowcaseCard key={item.key} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
