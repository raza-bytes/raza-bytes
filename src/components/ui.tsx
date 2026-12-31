import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BotHead } from './Robot'

export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true)
        io.disconnect()
      }
    }, { rootMargin: '0px 0px -40px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`}>{children}</div>
}

export function SectionHeader({ label, title, accent, children }: { label: string; title: string; accent: string; children: ReactNode }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase tracking-widest">
        <BotHead className="size-4 text-primary" />{label}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold text-balance sm:text-5xl">
        {title} <span className="text-primary">{accent}</span>
      </h2>
      <p className="mt-5 text-pretty text-muted sm:text-lg">{children}</p>
    </Reveal>
  )
}

/** Circuit trace between sections, with a robot node in the middle. */
export function Divider() {
  return (
    <div className="mx-auto flex max-w-md items-center gap-3 px-6 text-primary" aria-hidden="true">
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-primary/60" />
      <BotHead className="size-5" />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-primary/60" />
    </div>
  )
}

export function Filters({ options, value, onChange, label }: { options: { name: string; count: number }[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="mb-10 flex flex-wrap justify-center gap-2">
      {options.map((o) => (
        <button key={o.name} type="button" aria-pressed={value === o.name} onClick={() => onChange(o.name)}
          className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition ${value === o.name ? 'border-primary bg-primary text-on-primary' : 'border-line hover:border-primary'}`}>
          {o.name} <span className="ml-1 text-xs">{o.count}</span>
        </button>
      ))}
    </div>
  )
}
