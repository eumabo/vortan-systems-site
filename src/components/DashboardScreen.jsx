import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, animate, useReducedMotion } from 'framer-motion'
import { dashboard } from '../data/heroContent'

/* -------------------------------------------------------------------------
 * Small helpers
 * ---------------------------------------------------------------------- */

// Parses "R$ 84.320" -> 84320, "37" -> 37, keeps prefix/suffix so we can
// re-format after animating the raw number.
function parseValue(str) {
  const isCurrency = str.trim().startsWith('R$')
  const digits = str.replace(/[^\d]/g, '')
  return { number: parseInt(digits || '0', 10), isCurrency }
}

function formatValue(n, isCurrency) {
  const rounded = Math.round(n)
  const withDots = rounded.toLocaleString('pt-BR')
  return isCurrency ? `R$ ${withDots}` : `${withDots}`
}

/**
 * Counts up from 0 to the target on mount, then (motion allowed) drifts
 * gently around the target forever — a tiny, realistic "live data" jitter.
 * Driven by a single Framer Motion value; the React state update is
 * skipped whenever the formatted string hasn't actually changed, so a
 * sub-pixel/sub-unit tween tick never forces a redundant re-render.
 */
function useLiveNumber(targetStr, { driftDelay = 0 } = {}) {
  const shouldReduceMotion = useReducedMotion()
  const { number, isCurrency } = useMemo(() => parseValue(targetStr), [targetStr])
  const mv = useMotionValue(0)
  const [display, setDisplay] = useState(() => formatValue(0, isCurrency))
  const lastDisplay = useRef(display)

  useEffect(() => {
    const unsub = mv.on('change', (v) => {
      const next = formatValue(v, isCurrency)
      if (next !== lastDisplay.current) {
        lastDisplay.current = next
        setDisplay(next)
      }
    })

    let driftTimeout
    let driftControls

    function startDrift() {
      if (shouldReduceMotion) return
      const tick = () => {
        const wobble = number * (0.004 + Math.random() * 0.01)
        const next = number + (Math.random() > 0.5 ? wobble : -wobble * 0.4)
        driftControls = animate(mv, next, { duration: 2.2, ease: 'easeInOut' })
        driftTimeout = setTimeout(tick, 5000 + Math.random() * 3000 + driftDelay)
      }
      driftTimeout = setTimeout(tick, 3000 + driftDelay)
    }

    const introControls = animate(mv, number, {
      duration: shouldReduceMotion ? 0.5 : 1.6,
      delay: shouldReduceMotion ? 0.2 : 0.9,
      ease: [0.16, 1, 0.3, 1],
      onComplete: startDrift,
    })

    return () => {
      unsub()
      introControls.stop()
      driftControls?.stop()
      clearTimeout(driftTimeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [number, isCurrency, shouldReduceMotion])

  return display
}

/* -------------------------------------------------------------------------
 * Sparkline — draws itself in on mount, then (motion allowed) a soft pulse
 * travels the line
 * ---------------------------------------------------------------------- */
function Sparkline() {
  const shouldReduceMotion = useReducedMotion()
  const points = '0,28 15,24 30,26 45,16 60,18 75,8 90,12 105,4 120,6'

  return (
    <svg viewBox="0 0 120 36" className="w-full h-9 overflow-visible" aria-hidden="true">
      <motion.polyline
        points={points}
        fill="none"
        stroke="url(#spark)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { duration: shouldReduceMotion ? 0.4 : 1.7, delay: shouldReduceMotion ? 0.1 : 1.1, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.4, delay: shouldReduceMotion ? 0.1 : 1.1 },
        }}
      />
      {/* A soft light that gently pulses at the last point, like a live ticker */}
      {!shouldReduceMotion && (
        <motion.circle
          cx="120"
          cy="6"
          r="2.4"
          fill="#F3E3B8"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4], scale: [0.6, 1.3, 1] }}
          transition={{ delay: 2.9, duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ filter: 'drop-shadow(0 0 3px rgba(243,227,184,0.9))' }}
        />
      )}
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8A672F" />
          <stop offset="100%" stopColor="#F3E3B8" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/* -------------------------------------------------------------------------
 * Bars — breathe independently, never in sync. Animates `scaleY` (a
 * transform) instead of `height`, so the browser never has to reflow the
 * layout on every frame — purely GPU compositing.
 * ---------------------------------------------------------------------- */
function Bars() {
  const shouldReduceMotion = useReducedMotion()
  const heights = [30, 46, 38, 58, 44, 66, 52]

  return (
    <div className="flex items-end gap-1.5 h-16" aria-hidden="true">
      {heights.map((h, i) => {
        const peak = Math.min(h + 10, 92)
        const low = Math.max(h - 6, 14)
        const scaleRest = h / peak
        const scaleLow = low / peak

        return (
          <motion.div
            key={i}
            className="w-2.5 rounded-full origin-bottom bg-gradient-to-t from-gold-700/60 to-gold-300"
            style={{ height: `${peak}%`, opacity: 0.5 + (i / heights.length) * 0.5, willChange: shouldReduceMotion ? undefined : 'transform' }}
            initial={{ scaleY: 0 }}
            animate={shouldReduceMotion ? { scaleY: scaleRest } : { scaleY: [scaleRest, 1, scaleLow, scaleRest] }}
            transition={
              shouldReduceMotion
                ? { duration: 0.5, delay: 0.3 + i * 0.05, ease: [0.16, 1, 0.3, 1] }
                : { duration: 5.5 + i * 0.7, delay: 1.3 + i * 0.12, repeat: Infinity, ease: 'easeInOut' }
            }
          />
        )
      })}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * KPI card with live counting number
 * ---------------------------------------------------------------------- */
function KpiCard({ kpi, index }) {
  const value = useLiveNumber(kpi.value, { driftDelay: index * 900 })
  return (
    <div className="rounded-[9px] bg-gradient-to-br from-white/[0.045] to-white/[0.015] border border-white/[0.06] px-[10px] py-[9px]">
      <p className="text-[8px] text-smoke-500 truncate">{kpi.label}</p>
      <p className="text-[12px] font-semibold text-smoke-100 mt-[3px] tracking-tight tabular-nums">{value}</p>
      <p className="text-[8px] text-gold-300 mt-[3px]">{kpi.delta}</p>
    </div>
  )
}

/* -------------------------------------------------------------------------
 * Orders table — one row quietly resolves from "Em andamento" to
 * "Finalizada" and back. The cycle is skipped under prefers-reduced-motion,
 * so the row simply holds its resting status.
 * ---------------------------------------------------------------------- */
function OrdersTable() {
  const shouldReduceMotion = useReducedMotion()
  const [resolved, setResolved] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion) return
    let cycle
    const flip = () => {
      setResolved(true)
      cycle = setTimeout(() => {
        setResolved(false)
        cycle = setTimeout(flip, 9000)
      }, 6000)
    }
    const initial = setTimeout(flip, 3400)
    return () => {
      clearTimeout(initial)
      clearTimeout(cycle)
    }
  }, [shouldReduceMotion])

  return (
    <div className="rounded-[9px] bg-gradient-to-br from-white/[0.045] to-white/[0.015] border border-white/[0.06] p-[11px] flex-1 min-h-0 overflow-hidden">
      <p className="text-[9px] text-smoke-500 mb-2">Ordens de serviço recentes</p>
      <div className="flex flex-col gap-1.5">
        {dashboard.orders.map((o) => {
          const isTracked = o.id === dashboard.orders[0].id
          const status = isTracked && resolved ? 'Finalizada' : o.status
          const isDone = status === 'Concluído' || status === 'Finalizada'
          return (
            <div key={o.id} className="flex items-center justify-between text-[10px] py-1 border-b border-white/[0.04] last:border-0">
              <span className="text-smoke-500 font-mono w-10">{o.id}</span>
              <span className="text-smoke-100 flex-1 truncate px-2">{o.client}</span>
              <span className="text-smoke-500 hidden sm:inline flex-1 truncate">{o.service}</span>
              <span className="relative inline-flex w-[74px] justify-end">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={status}
                    initial={{ opacity: 0, y: 4, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`px-2 py-0.5 rounded-full text-[8px] whitespace-nowrap ${
                      isDone ? 'bg-gold-500/15 text-gold-300' : 'bg-white/[0.06] text-smoke-300'
                    }`}
                  >
                    {status}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
 * Sidebar — active icon breathes very softly
 * ---------------------------------------------------------------------- */
function Sidebar() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <div className="w-[14%] h-full bg-gradient-to-b from-[#0D0D0E] to-[#0A0A0B] border-r border-white/[0.05] flex flex-col items-center py-[13px] gap-[15px]" aria-hidden="true">
      <div className="w-[18px] h-[18px] mb-0.5 rounded-[5px] bg-gold-metal" />
      {['dash', 'orders', 'clients', 'finance', 'settings'].map((k, i) => (
        <motion.div
          key={k}
          className={`w-5 h-5 rounded-md ${
            i === 0
              ? 'bg-gradient-to-br from-gold-100/20 to-gold-700/15 shadow-[inset_0_0_0_1px_rgba(224,190,121,0.35),0_0_10px_-2px_rgba(224,190,121,0.4)]'
              : 'bg-white/[0.04]'
          }`}
          animate={i === 0 && !shouldReduceMotion ? { opacity: [1, 0.82, 1] } : {}}
          transition={i === 0 && !shouldReduceMotion ? { duration: 3.6, repeat: Infinity, ease: 'easeInOut' } : {}}
        />
      ))}
    </div>
  )
}

/**
 * The whole dashboard is a decorative product mockup living inside the
 * laptop screen graphic — the real message is the headline and copy next
 * to it. Hidden from assistive tech at the HeroVisual level (see
 * HeroVisual.jsx) so screen readers don't announce mock data/loops.
 */
export default function DashboardScreen() {
  return (
    <div className="w-full h-full bg-[#0A0A0B] text-smoke-100 font-body select-none overflow-hidden flex">
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 px-[14px] pt-[14px] pb-3 flex flex-col gap-[11px] overflow-hidden">
        {/* Topbar */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8px] font-mono tracking-[0.12em] text-smoke-500 uppercase">{dashboard.brand}</p>
            <p className="text-[12.5px] font-semibold text-smoke-100 tracking-tight mt-px">Painel geral</p>
          </div>
          <div className="w-[19px] h-[19px] rounded-full bg-gradient-to-br from-gold-50 to-gold-700" />
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-3 gap-[9px]">
          {dashboard.kpis.map((k, i) => (
            <KpiCard key={k.label} kpi={k} index={i} />
          ))}
        </div>

        {/* Chart + bars row */}
        <div className="grid grid-cols-2 gap-[9px] flex-1 min-h-0">
          <div className="rounded-[9px] bg-gradient-to-br from-white/[0.045] to-white/[0.015] border border-white/[0.06] p-[11px] flex flex-col justify-between">
            <p className="text-[8px] text-smoke-500">Receita — 30 dias</p>
            <Sparkline />
          </div>
          <div className="rounded-[9px] bg-gradient-to-br from-white/[0.045] to-white/[0.015] border border-white/[0.06] p-[11px] flex flex-col justify-between">
            <p className="text-[8px] text-smoke-500">Ordens por dia</p>
            <Bars />
          </div>
        </div>

        <OrdersTable />
      </div>
    </div>
  )
}
