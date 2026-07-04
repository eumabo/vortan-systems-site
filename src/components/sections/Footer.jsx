import Reveal from '../ui/Reveal'
import { iconMap } from '../ui/Icons'
import { footer } from '../../data/siteContent'

export default function Footer() {
  return (
    <footer id="contato" className="relative overflow-hidden bg-void border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_800px_400px_at_15%_0%,rgba(217,149,0,0.06),transparent_60%)] pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-[1360px] mx-auto px-8 lg:px-14 pt-20 pb-10">
        <div className="grid md:grid-cols-[1.3fr_0.8fr_1fr] gap-12 lg:gap-8 pb-14 border-b border-white/[0.07]">
          <Reveal>
            <img
              src="/vortan-systems-logo.png"
              alt="Vortan Systems"
              className="h-20 sm:h-24 w-auto object-contain object-left"
            />
            <p className="mt-6 text-[14px] text-smoke-300 max-w-xs">{footer.tagline}</p>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="text-[11px] font-mono tracking-[0.08em] uppercase text-smoke-500 mb-5">{footer.columnsTitle}</p>
            <ul className="flex flex-col gap-3.5">
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] text-smoke-300 hover:text-gold-300 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="text-[11px] font-mono tracking-[0.08em] uppercase text-smoke-500 mb-5">{footer.contactTitle}</p>
            <ul className="flex flex-col gap-4">
              {footer.contacts.map((c) => {
                const Icon = iconMap[c.icon]
                return (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-3 text-[13.5px] text-smoke-300 hover:text-smoke-100 transition-colors duration-300"
                    >
                      <span className="w-8 h-8 rounded-full flex items-center justify-center border border-white/[0.1] text-smoke-500 group-hover:border-gold-300/50 group-hover:text-gold-300 transition-colors duration-300 shrink-0">
                        <Icon className="w-[15px] h-[15px]" />
                      </span>
                      {c.value}
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-smoke-500">{footer.copyright}</p>
          <p className="text-[12px] font-mono tracking-[0.06em] uppercase text-smoke-500">
            Feito com <span className="text-gold-300">tecnologia</span> própria.
          </p>
        </div>
      </div>
    </footer>
  )
}
