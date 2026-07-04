import React from 'react'

/**
 * These two button treatments are lifted verbatim (same classes, same
 * shadows, same easing) from Hero.jsx / Header.jsx so every CTA on the
 * page — not just the Hero's — reads as the same object designed once.
 */
export function GoldButton({ children, className = '', size = 'md', href, target, rel, ...rest }) {
  const sizing = size === 'lg' ? 'px-[30px] py-[17px] text-[14px]' : 'px-[26px] py-[15px] text-[13.5px]'
  const Component = href ? 'a' : 'button'
  const props = href
    ? { href, target, rel: rel ?? (target === '_blank' ? 'noreferrer' : undefined), ...rest }
    : { type: 'button', ...rest }

  return (
    <Component
      className={`inline-flex items-center justify-center rounded-full ${sizing} font-semibold text-[#241804] bg-gold-metal
        shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_-6px_12px_rgba(0,0,0,0.18)_inset,0_12px_30px_-8px_rgba(217,149,0,0.55)]
        transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
        hover:-translate-y-px hover:scale-[1.015]
        hover:shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_-6px_12px_rgba(0,0,0,0.16)_inset,0_16px_38px_-8px_rgba(217,149,0,0.7)] ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export function GhostButton({ children, className = '', size = 'md', href, target, rel, ...rest }) {
  const sizing = size === 'lg' ? 'px-[30px] py-[17px] text-[14px]' : 'px-[26px] py-[15px] text-[13.5px]'
  const Component = href ? 'a' : 'button'
  const props = href
    ? { href, target, rel: rel ?? (target === '_blank' ? 'noreferrer' : undefined), ...rest }
    : { type: 'button', ...rest }

  return (
    <Component
      className={`inline-flex items-center justify-center rounded-full ${sizing} font-medium text-smoke-100 border border-white/[0.14] bg-white/[0.02] hover:border-gold-300/55 hover:bg-white/[0.05] hover:-translate-y-px transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
