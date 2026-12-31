import type { Art } from '../data'
import { BotHead } from './Robot'

const bubble = 'w-fit max-w-[85%] rounded-xl px-3 py-1.5 text-xs'

/** Illustrations of what each product does. They are drawings, not screenshots. */
export function ProjectArt({ art }: { art: Art }) {
  return <div className="w-full max-w-72 text-white" aria-hidden="true">{drawings[art]}</div>
}

const drawings: Record<Art, React.ReactNode> = {
  chat: (
    <div className="space-y-2">
      <p className={`${bubble} ml-auto rounded-br-none bg-white/20`}>What should I restock this week?</p>
      <div className="flex items-end gap-2">
        <BotHead className="size-7 shrink-0" />
        <p className={`${bubble} rounded-bl-none bg-black/45`}>Checking your inventory now<span className="type-dot">…</span></p>
      </div>
    </div>
  ),
  speed: (
    <div className="space-y-3 font-mono text-xs">
      <div><p className="mb-1">Before · 4.8s</p><div className="h-3 rounded-full bg-white/35" /></div>
      <div><p className="mb-1">After · 1.1s</p><div className="h-3 w-[23%] rounded-full bg-white" /></div>
    </div>
  ),
  stages: (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className="flex flex-1 items-center last:flex-none">
          <span className="grid size-8 place-items-center rounded-lg border border-white/50 bg-black/35 font-mono text-xs">{n}</span>
          {n < 6 && <span className="h-px flex-1 bg-white/50" />}
        </div>
      ))}
    </div>
  ),
  forecast: (
    <svg viewBox="0 0 280 90" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round">
      <path d="M4 86H276" opacity=".35" strokeWidth="1.500" />
      <path d="M8 70 48 60 84 66 124 46 164 50" />
      <path d="M164 50 200 34 236 26 272 10" strokeDasharray="3 7" />
      <circle cx="164" cy="50" r="5" fill="currentColor" />
    </svg>
  ),
  triage: (
    <svg viewBox="0 0 280 100" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M58 50h52M164 50h22l24-32h22M186 50h46M186 50l24 32h22" opacity=".6" />
      <rect x="8" y="32" width="50" height="34" rx="9" fill="#0006" /><path d="M20 45h26M20 54h16" />
      <rect x="112" y="24" width="52" height="50" rx="14" fill="#0006" /><path d="M130 44v8M146 44v8M130 62h16M138 24V14" strokeLinecap="round" />
      <circle cx="244" cy="18" r="11" fill="#0006" /><circle cx="244" cy="50" r="11" fill="#0006" /><circle cx="244" cy="82" r="11" fill="currentColor" />
    </svg>
  ),
  docs: (
    <svg viewBox="0 0 280 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="20" y="10" width="64" height="80" rx="7" fill="#0005" /><path d="M32 28h40M32 42h40M32 56h26" opacity=".7" />
      <path d="M100 50h72m-9-8 9 8-9 8" />
      <rect x="190" y="10" width="64" height="80" rx="7" fill="#0005" /><path d="m202 28 4 4 7-8M220 28h22M202 48l4 4 7-8M220 48h22M202 68l4 4 7-8M220 68h22" />
    </svg>
  ),
}
