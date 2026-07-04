import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import Eyebrow from '../ui/Eyebrow'
import { iconMap } from '../ui/Icons'
import { benefits } from '../../data/siteContent'

function BenefitCard({ item, index }) {
  const Icon = iconMap[item.icon]

  if (item.featured) {
    return (
      <Reveal delay={0.05} y={22} className="sm:col-span-2 lg:col-span-3">
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[20px] border border-gold-300/25 bg-gradient-to-br from-gold-300/[0.09] via-white/[0.02] to-transparent p-8 lg:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-8 sm:gap-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_500px_260px_at_85%_20%,rgba(255,204,51,0.16),transparent_65%)] pointer-events-none" aria-hidden="true" />
          <div className="relative flex items-center gap-4">
            <span className="w-12 h-12 rounded-[13px] flex items-center justify-center bg-gradient-to-br from-gold-100/20 to-gold-700/15 border border-gold-300/25 text-gold-300 shrink-0">
              <Icon className="w-[22px] h-[22px]" />
            </span>
            <div>
              <h3 className="font-display font-semibold text-smoke-100 text-[18px]">{item.title}</h3>
              <p className="text-[13.5px] leading-[1.6] text-smoke-300 mt-1 max-w-sm">{item.description}</p>
            </div>
          </div>
          <div className="relative sm:ml-auto sm:pl-10 sm:border-l sm:border-white/[0.1] shrink-0">
            <p className="text-[13px] text-smoke-500">{item.statLabel}</p>
            <p className="text-gold-metal font-display font-bold text-[40px] leading-none tracking-tight mt-1">{item.stat}</p>
          </div>
        </motion.div>
      </Reveal>
    )
  }

  return (
    <Reveal delay={(index % 3) * 0.07} y={22}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="group relative h-full rounded-[20px] border border-white/[0.08] bg-gradient-to-br from-white/[0.035] to-white/[0.01] p-7 hover:border-gold-300/30 transition-colors duration-500"
      >
        <span className="w-11 h-11 rounded-[12px] flex items-center justify-center bg-gradient-to-br from-gold-100/15 to-gold-700/10 border border-gold-300/20 text-gold-300 mb-6">
          <Icon className="w-5 h-5" />
        </span>
        <h3 className="font-display font-semibold text-smoke-100 text-[16px] mb-2">{item.title}</h3>
        <p className="text-[13.5px] leading-[1.65] text-smoke-500">{item.description}</p>
      </motion.div>
    </Reveal>
  )
}

export default function Benefits() {
  const rest = benefits.items.filter((i) => !i.featured)
  const featured = benefits.items.find((i) => i.featured)

  return (
    <section className="relative overflow-hidden bg-void py-32 lg:py-40 border-t border-white/[0.06]">
      <div className="relative max-w-[1360px] mx-auto px-8 lg:px-14">
        <div className="max-w-2xl mb-16">
          <Reveal>
            <Eyebrow>{benefits.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-8 font-display font-semibold leading-[1.1] tracking-[-0.01em] text-smoke-100 text-[clamp(28px,4vw,42px)]">
              {benefits.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((item, i) => (
            <BenefitCard key={item.title} item={item} index={i} />
          ))}
          {featured && <BenefitCard item={featured} index={rest.length} />}
        </div>
      </div>
    </section>
  )
}
