import { useState } from 'react'
import { LuArrowRight, LuArrowUpRight } from 'react-icons/lu'
import { FaGithub } from 'react-icons/fa6'
import { profile, projects, type Project } from '../data'
import { ProjectArt } from './ProjectArt'
import { Filters, Reveal, SectionHeader } from './ui'

function Title({ p }: { p: Project }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="font-display text-xl font-bold">{p.name}</h3>
        <p className="text-sm text-primary">{p.kind}</p>
      </div>
      {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="icon-btn shrink-0" aria-label={`Visit ${p.name}`}><LuArrowUpRight /></a>}
    </div>
  )
}

const Tags = ({ p }: { p: Project }) => <ul className="mt-auto flex flex-wrap gap-2 pt-5">{p.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>

function Featured({ p }: { p: Project }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden transition hover:border-primary">
      <div className="relative grid h-52 place-items-center px-6 pb-8" style={{ background: `linear-gradient(135deg, hsl(${p.hue} 60% 14%), hsl(${p.hue} 62% 34%))` }}>
        {p.art && <ProjectArt art={p.art} />}
        <span className="absolute bottom-3 left-4 rounded-md bg-black/60 px-2.5 py-1 font-mono text-xs text-white">{p.metric}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Title p={p} />
        <p className="mt-3 text-muted">{p.summary}</p>
        {p.notes && (
          <dl className="mt-4 space-y-3 border-l-2 border-primary/50 pl-4 text-sm">
            {p.notes.map(([k, v]) => <div key={k}><dt className="font-semibold">{k}</dt><dd className="text-muted">{v}</dd></div>)}
          </dl>
        )}
        {p.pipeline && (
          <ol aria-label="Pipeline" className="mt-5 flex flex-wrap items-center gap-1.5 font-mono text-xs text-primary">
            {p.pipeline.map((s, i) => (
              <li key={s} className="flex items-center gap-1.5">
                {i > 0 && <LuArrowRight aria-hidden="true" />}<span className="rounded border border-primary/40 px-2 py-1">{s}</span>
              </li>
            ))}
          </ol>
        )}
        <Tags p={p} />
      </div>
    </article>
  )
}

function Compact({ p }: { p: Project }) {
  return (
    <article className="card flex h-full flex-col border-t-2 p-6 transition hover:border-primary" style={{ borderTopColor: `hsl(${p.hue} 60% 45%)` }}>
      <Title p={p} />
      <p className="mt-3 text-sm text-muted">{p.summary}</p>
      <p className="mt-3 font-mono text-xs text-primary">{p.metric}</p>
      <Tags p={p} />
    </article>
  )
}

export function Projects() {
  const [cat, setCat] = useState('All')
  const options = ['All', 'AI Products', 'SaaS & Data'].map((name) => ({ name, count: projects.filter((p) => name === 'All' || p.category === name).length }))
  const shown = projects.filter((p) => cat === 'All' || p.category === cat)
  const featured = shown.filter((p) => p.art)
  const compact = shown.filter((p) => !p.art)

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <SectionHeader label="Portfolio" title="Featured" accent="Projects">
        AI products and SaaS platforms I've designed, built and shipped.
      </SectionHeader>
      <Filters label="Filter projects" options={options} value={cat} onChange={setCat} />
      <div className="grid gap-6 md:grid-cols-2">{featured.map((p) => <Reveal key={p.name}><Featured p={p} /></Reveal>)}</div>
      <div className="mt-6 grid gap-6 md:grid-cols-3">{compact.map((p) => <Reveal key={p.name}><Compact p={p} /></Reveal>)}</div>
      <div className="mt-12 text-center"><a href={profile.github} target="_blank" rel="noreferrer" className="btn"><FaGithub /> View GitHub Profile</a></div>
    </section>
  )
}
