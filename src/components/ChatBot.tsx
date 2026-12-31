import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { LuSend, LuX } from 'react-icons/lu'
import { profile, projects, skillGroups, skills } from '../data'
import { BotHead } from './Robot'

type Message = { from: 'bot' | 'user'; text: string }

const list = (group: string) => skills.filter((s) => s.group === group).map((s) => s.name).join(', ')

/** Scripted answers taken from the portfolio data. The first rule that matches wins. */
const rules: [RegExp, string][] = [
  ...projects.map((p): [RegExp, string] => [
    new RegExp(`\\b${p.name.split(/[ .]/)[0]}\\b`, 'i'),
    [`${p.name} (${p.kind}): ${p.summary}`, ...(p.notes ?? []).map(([, text]) => text)].join(' '),
  ]),
  [/\bclara\b/i, 'Clara is the AI store manager inside Scalyx.ai. Ahmad designed and built its RAG pipeline, agent architecture and safety guardrails end to end.'],
  [/contact|email|phone|call|hire|reach|available/i, `Email ${profile.email} or call ${profile.phone}. You can also use the contact form on this page.`],
  [/where|location|based|city|country/i, `Ahmad is based in ${profile.location}.`],
  [/stud|educat|degree|universit/i, 'BSc in Software Engineering from The University of Lahore, 2017 to 2021.'],
  [/\b(cv|resume|résumé)\b/i, 'Use the Download Resume button at the top of the page to get the PDF.'],
  [/project|portfolio|built|work on/i, `Projects include ${projects.map((p) => p.name).join(', ')}. Ask me about any of them.`],
  [/experience|years|career|job|background/i, '5+ years: MERN developer at Recode Solutions (2021–2022), senior freelance full stack developer (2023–2024), and since April 2024 lead AI product engineer for startups.'],
  [/\b(ai|rag|agents?|llm|ml)\b|langchain/i, `AI skills: ${list('AI & Agents')}.`],
  [/front ?end|react|next/i, `Frontend: ${list('Frontend')}.`],
  [/back ?end|api|node|python/i, `Backend: ${list('Backend')}.`],
  [/cloud|devops|aws|docker|deploy/i, `Cloud and DevOps: ${list('Cloud & DevOps')}.`],
  [/architect|system design/i, `Architecture: ${list('Architecture')}.`],
  [/data|sql|postgres|etl/i, `Data: ${list('Data')}.`],
  [/test|\btools?\b/i, `Testing and tools: ${list('Testing & Tools')}.`],
  [/skill|stack|tech/i, `Main areas: ${skillGroups.join(', ')}. Ask about one for details.`],
  [/\b(who are you|bot|robot|real)\b/i, "I'm a small scripted bot, not a language model. My answers were written from Ahmad's portfolio."],
  [/\b(hi|hello|hey|salam|assalam)/i, "Hello! Ask me about Ahmad's projects, skills or experience."],
]
const named = (q: string) => {
  const text = ` ${q.toLowerCase().replace(/[?!,;]|\.(?=\s|$)/g, ' ')} `
  const hit = skills.filter((s) => text.includes(` ${s.name.toLowerCase()} `)).sort((a, b) => b.name.length - a.name.length)[0]
  return hit && `Yes, ${hit.name} is in Ahmad's stack, under ${hit.group}.`
}
const answer = (q: string) => named(q) ?? rules.find(([re]) => re.test(q))?.[1] ?? `I don't have an answer for that. Try projects, skills or experience, or email ${profile.email}.`

const suggestions = ['AI skills', 'Projects', 'Experience', 'Contact']

export function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ from: 'bot', text: "Beep boop! I'm Byte, a scripted assistant. Ask me about Ahmad's work." }])
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  const close = () => {
    setOpen(false)
    toggle.current?.focus()
  }
  const ask = (q: string) => setMessages((m) => [...m, { from: 'user', text: q }, { from: 'bot', text: answer(q) }])
  const submit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = input.current!.value.trim()
    if (!q) return
    ask(q)
    input.current!.value = ''
  }

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }) }, [messages, open])
  useEffect(() => { if (open) input.current?.focus() }, [open])

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6" onKeyDown={(e) => e.key === 'Escape' && open && close()}>
      {open && (
        <div role="dialog" aria-label="Chat with Byte" className="card absolute right-0 bottom-16 flex h-[min(30rem,70svh)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden shadow-2xl">
          <div className="flex items-center gap-3 border-b border-line p-4">
            <BotHead className="size-8 text-primary" />
            <div className="mr-auto"><p className="font-display font-bold">Byte</p><p className="text-xs text-muted">Scripted answers about my work</p></div>
            <button type="button" className="icon-btn" onClick={close} aria-label="Close chat"><LuX /></button>
          </div>
          <div ref={log} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <p key={i} className={`w-fit max-w-[85%] rounded-xl px-3 py-2 text-sm wrap-anywhere ${m.from === 'user' ? 'ml-auto rounded-br-none bg-primary text-on-primary' : 'rounded-bl-none border border-line bg-bg'}`}>{m.text}</p>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 px-4 pb-3">{suggestions.map((s) => <button key={s} type="button" className="chip hover:border-primary hover:text-primary" onClick={() => ask(s)}>{s}</button>)}</div>
          <form onSubmit={submit} className="flex gap-2 border-t border-line p-3">
            <input ref={input} aria-label="Your question" placeholder="Ask a question" className="field mt-0 text-base" maxLength={200} />
            <button className="btn btn-primary px-3 py-2" aria-label="Send"><LuSend /></button>
          </form>
        </div>
      )}
      <button ref={toggle} type="button" onClick={() => (open ? close() : setOpen(true))} aria-expanded={open} aria-label={open ? 'Close chat' : 'Chat with Byte, the portfolio bot'}
        className="grid size-13 place-items-center rounded-full bg-primary text-on-primary shadow-lg transition hover:scale-105">
        {open ? <LuX className="size-6" /> : <BotHead className="size-8" />}
      </button>
    </div>
  )
}
