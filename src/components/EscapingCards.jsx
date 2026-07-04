import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import FloatingCard from './FloatingCard'
import { floatingCards } from '../data/heroContent'

/* Double-check mark, like a message-read receipt. Sits gray ("sent"),
 * then quietly turns gold-blue ("read") on a loop — very small, very quiet.
 * The loop is skipped for prefers-reduced-motion; the mark simply settles
 * in the "read" state instead of cycling. */
function ReadReceipt() {
  const shouldReduceMotion = useReducedMotion()
  const [read, setRead] = useState(shouldReduceMotion)

  useEffect(() => {
    if (shouldReduceMotion) return
    let t2
    const t1 = setTimeout(function cycle() {
      setRead(true)
      t2 = setTimeout(() => {
        setRead(false)
        t2 = setTimeout(cycle, 6500)
      }, 4500)
    }, 2600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [shouldReduceMotion])

  return (
    <svg width="14" height="9" viewBox="0 0 16 10" fill="none" className="shrink-0" aria-hidden="true">
      <motion.path
        d="M1 5L4.5 8.5L10 2"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ stroke: read ? '#5AC8FA' : '#8A8A8E' }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />
      <motion.path
        d="M6 5L9.5 8.5L15 2"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ stroke: read ? '#5AC8FA' : '#8A8A8E' }}
        transition={{ duration: 0.6, ease: 'easeInOut', delay: 0.05 }}
      />
    </svg>
  )
}

/* Small "Aprovado" pill that breathes into view on the budget card, holds,
 * then fades — as if approval just landed and will land again. Under
 * prefers-reduced-motion it fades in once and stays put. */
function ApprovedBadge() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="absolute -top-2.5 -right-2.5 flex items-center gap-[4px] pl-[7px] pr-[9px] py-[4px] rounded-full
        bg-gradient-to-b from-gold-100 to-gold-500 shadow-[0_4px_14px_-4px_rgba(201,162,76,0.7),0_0_0_1px_rgba(255,255,255,0.25)_inset]"
      initial={{ opacity: 0, scale: 0.6, y: -4 }}
      animate={
        shouldReduceMotion
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: [0, 1, 1, 0], scale: [0.6, 1, 1, 0.9], y: [-4, 0, 0, -2] }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0.5, delay: 1.2, ease: [0.16, 1, 0.3, 1] }
          : {
              duration: 3.2,
              times: [0, 0.18, 0.82, 1],
              delay: 3.4,
              repeat: Infinity,
              repeatDelay: 5.5,
              ease: 'easeInOut',
            }
      }
    >
      <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M2 6.2L4.6 9L10 3" stroke="#241804" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[8.5px] font-semibold tracking-wide text-[#241804]">Aprovado</span>
    </motion.div>
  )
}

function BudgetCard() {
  const d = floatingCards.budget
  return (
    <div className="relative p-[18px] w-[clamp(168px,42vw,208px)] font-body">
      <ApprovedBadge />
      <div className="flex items-center justify-between mb-[9px]">
        <p className="text-[9px] font-mono tracking-wide text-smoke-300">{d.title}</p>
        <motion.span
          className="w-1.5 h-1.5 rounded-full bg-gold-300"
          animate={{ boxShadow: ['0 0 6px 1px rgba(224,190,121,0.6)', '0 0 10px 3px rgba(224,190,121,0.85)', '0 0 6px 1px rgba(224,190,121,0.6)'] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <p className="text-[11px] font-medium text-smoke-100 mb-[9px]">{d.client}</p>
      <ul className="space-y-[5px] mb-[11px]">
        {d.items.map((item) => (
          <li key={item} className="text-[10px] text-smoke-500 flex items-center gap-[7px]">
            <span className="w-[3.5px] h-[3.5px] shrink-0 rounded-full bg-gold-300/80" />
            {item}
          </li>
        ))}
      </ul>
      <div className="pt-[10px] border-t border-white/10 flex items-center justify-between">
        <span className="text-[9px] text-smoke-500">Total</span>
        <span className="text-[14px] font-semibold text-gold-metal">{d.total}</span>
      </div>
    </div>
  )
}

function WhatsappCard() {
  const d = floatingCards.whatsapp
  return (
    <div className="p-[17px] w-[clamp(160px,40vw,198px)] font-body">
      <div className="flex items-center gap-[9px] mb-[11px]">
        <div className="w-[23px] h-[23px] rounded-full bg-gradient-to-br from-green-300 to-green-600 shadow-[0_2px_8px_-2px_rgba(22,163,74,0.5)]" />
        <p className="text-[11px] text-smoke-100 font-medium">{d.contact}</p>
      </div>
      <div className="flex flex-col gap-[7px]">
        {d.messages.map((m, i) => (
          <div key={i} className={`flex items-end gap-[5px] ${m.from === 'shop' ? 'self-end' : 'self-start'}`}>
            <div
              className={`text-[10.5px] leading-[1.4] px-[11px] py-[7px] rounded-[13px] max-w-[150px] ${
                m.from === 'shop'
                  ? 'bg-gradient-to-br from-gold-300/20 to-gold-300/10 text-smoke-100 rounded-br-[4px]'
                  : 'bg-white/[0.08] text-smoke-300 rounded-bl-[4px]'
              }`}
            >
              {m.text}
            </div>
            {m.from === 'shop' && <ReadReceipt />}
          </div>
        ))}
      </div>
    </div>
  )
}

function FinanceCard() {
  const d = floatingCards.finance
  return (
    <div className="p-4 w-[clamp(146px,36vw,178px)] font-body">
      <p className="text-[9px] text-smoke-500 mb-[3px]">{d.period}</p>
      <p className="text-[11px] text-smoke-100 font-medium mb-[9px]">{d.title}</p>
      <p className="text-[18px] font-semibold text-gold-metal mb-[5px]">{d.value}</p>
      <div className="flex items-center gap-[5px]">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2 8L5 5L7 7L10 3" stroke="#E0BE79" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span className="text-[10px] text-gold-300">{d.trend}</span>
      </div>
    </div>
  )
}

export default function EscapingCards() {
  return (
    <div className="pointer-events-none absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
      {/* Nearest layer — overlaps the top-right of the screen, largest shadow, fastest drift */}
      <FloatingCard
        depth={3}
        delay={2.55}
        rotate={5}
        floatDuration={8.5}
        floatRange={14}
        rotateRange={1.6}
        beamPosition="-top-5 -left-10"
        className="-top-[2%] -right-[8%] z-30"
      >
        <BudgetCard />
      </FloatingCard>

      {/* Mid layer — overlaps the bottom-left of the screen */}
      <FloatingCard
        depth={2}
        delay={2.75}
        rotate={-4}
        floatDuration={11.5}
        floatRange={10}
        rotateRange={1.1}
        beamPosition="top-5 -right-8"
        className="bottom-[12%] -left-[10%] z-20"
      >
        <WhatsappCard />
      </FloatingCard>

      {/* Farthest layer — smallest, softest shadow, slowest drift */}
      <FloatingCard
        depth={1}
        delay={2.95}
        rotate={3}
        floatDuration={14}
        floatRange={8}
        rotateRange={1.8}
        beamPosition="-top-4 left-5"
        className="-bottom-[4%] right-[9%] z-[15] opacity-[0.97]"
      >
        <FinanceCard />
      </FloatingCard>
    </div>
  )
}
