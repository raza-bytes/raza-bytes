import { useEffect, useRef } from 'react'

/** The mascot. Its eyes follow the pointer, it blinks, floats and waves. */
export function Robot({ className = '', wave = true }: { className?: string; wave?: boolean }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !matchMedia('(pointer: fine)').matches) return
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 3)
      const d = Math.hypot(dx, dy) || 1
      const reach = Math.min(1, d / 200)
      el.style.setProperty('--ex', `${(dx / d) * 7 * reach}px`)
      el.style.setProperty('--ey', `${(dy / d) * 5 * reach}px`)
    }
    addEventListener('pointermove', look, { passive: true })
    return () => removeEventListener('pointermove', look)
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 200 210" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bot-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f7f7" />
          <stop offset="1" stopColor="#a9bcbd" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="204" rx="44" ry="5" fill="#000" opacity=".25" />
      <g className="bot-float">
        <path d="M100 28V13" stroke="#8fa3a5" strokeWidth="4" />
        <circle className="bot-led" cx="100" cy="10" r="7" fill="#00d5bf" />
        <rect x="26" y="58" width="14" height="32" rx="7" fill="#00a896" />
        <rect x="160" y="58" width="14" height="32" rx="7" fill="#00a896" />
        <path d="M48 142q-20 14-14 38" stroke="#a9bcbd" strokeWidth="13" strokeLinecap="round" fill="none" />
        <circle cx="34" cy="182" r="9" fill="#00a896" />
        <g className={wave ? 'bot-arm' : ''}>
          <path d="M152 142q26-6 28-34" stroke="#a9bcbd" strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="180" cy="103" r="10" fill="#00a896" />
        </g>
        <path d="M58 128h84l-6 48q-2 18-20 18H84q-18 0-20-18z" fill="url(#bot-shell)" />
        <rect x="76" y="142" width="48" height="30" rx="8" fill="#101a1c" />
        <path d="M82 157h8l5-8 8 16 5-8h10" stroke="#2ff0da" strokeWidth="2.500" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="36" y="28" width="128" height="94" rx="34" fill="url(#bot-shell)" />
        <rect x="49" y="44" width="102" height="62" rx="24" fill="#101a1c" />
        <g className="bot-eyes">
          <g className="bot-lids" fill="#2ff0da">
            <rect x="70" y="60" width="15" height="21" rx="7.500" />
            <rect x="115" y="60" width="15" height="21" rx="7.500" />
          </g>
        </g>
        <path d="M89 91q11 8 22 0" stroke="#2ff0da" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/** Small robot head for buttons, labels and dividers. */
export function BotHead({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" aria-hidden="true">
      <path d="M16 8V4M2.500 15v5M29.500 15v5" />
      <rect x="6" y="8" width="20" height="18" rx="6" />
      <path d="M12 15.500v2M20 15.500v2M13 22h6" />
    </svg>
  )
}
