import { motion, useReducedMotion } from "framer-motion";
import Reveal from "../ui/Reveal";
import Eyebrow from "../ui/Eyebrow";
import GoldParticles from "../GoldParticles";
import { about } from "../../data/siteContent";

/* Quiet signature visual for this section: a slow concentric-ring emblem,
 * not a screenshot or a card — the point is restraint after Hero's density. */
function StudioMark() {
  const shouldReduceMotion = useReducedMotion();
  const rings = [
    { r: 118, dash: "2 14", opacity: 0.35, duration: 46 },
    { r: 92, dash: "1 10", opacity: 0.5, duration: 34 },
    { r: 64, dash: "0.5 7", opacity: 0.7, duration: 24 },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[380px] aspect-square">
      <GoldParticles className="opacity-70" />
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,204,51,0.14),transparent_65%)] blur-2xl" />

      <svg viewBox="0 0 260 260" className="relative w-full h-full">
        <defs>
          <linearGradient id="about-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF4C7" />
            <stop offset="50%" stopColor="#D99500" />
            <stop offset="100%" stopColor="#8A5600" />
          </linearGradient>
        </defs>

        {rings.map((ring, i) => (
          <motion.circle
            key={ring.r}
            cx="130"
            cy="130"
            r={ring.r}
            fill="none"
            stroke="url(#about-ring)"
            strokeWidth="1"
            strokeDasharray={ring.dash}
            style={{ opacity: ring.opacity, transformOrigin: "130px 130px" }}
            animate={
              shouldReduceMotion ? {} : { rotate: i % 2 === 0 ? 360 : -360 }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: ring.duration, repeat: Infinity, ease: "linear" }
            }
          />
        ))}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src="/favicon.png"
          alt="Vortan Systems"
          className="w-[120px] sm:w-[135px] h-auto object-contain translate-y-[12px] drop-shadow-[0_0_32px_rgba(217,149,0,0.55)]"
        />
      </div>

      {/* One small floating fact card — the only card in this section, kept deliberately quiet */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 rounded-[14px] border border-white/[0.12] bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-2xl px-5 py-4 shadow-card-float w-[220px]"
      >
        <p className="text-[9px] font-mono tracking-[0.08em] uppercase text-smoke-500 mb-1.5">
          Como trabalhamos
        </p>
        <p className="text-[13px] leading-[1.5] text-smoke-100">
          Pensado ao lado de quem usa, todos os dias.
        </p>
      </motion.div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-void py-32 lg:py-40"
    >
      <div
        className="absolute inset-0 bg-radial-fade pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative max-w-[1360px] mx-auto px-8 lg:px-14 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-10 items-center">
        <div className="max-w-xl">
          <Reveal>
            <Eyebrow>{about.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-8 font-display font-semibold leading-[1.15] tracking-[-0.01em] text-smoke-100 text-[clamp(28px,4vw,44px)]">
              {about.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block text-gold-metal">{about.goldLine}</span>
              <span className="block">{about.tail}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 text-[16px] leading-[1.75] text-smoke-300 max-w-[440px]">
              {about.paragraph}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
              {about.markers.map((marker) => (
                <span
                  key={marker}
                  className="inline-flex items-center gap-2.5 text-[11.5px] font-mono tracking-[0.03em] text-smoke-500"
                >
                  <span className="w-1 h-1 rounded-full bg-gold-300" />
                  {marker}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={20}>
          <StudioMark />
        </Reveal>
      </div>
    </section>
  );
}
