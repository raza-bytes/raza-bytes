import { useEffect, useState } from 'react'
import { LuBriefcase, LuGraduationCap, LuMapPin } from 'react-icons/lu'
import { highlights, profile, stats, timeline } from '../data'
import { Reveal, SectionHeader, useInView } from './ui'

function Stat({ value, suffix, label }: (typeof stats)[number]) {
  const [ref, seen] = useInView<HTMLDivElement>()
  const [n, setN] = useState(value)
  useEffect(() => {
    if (!seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    let raf = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, Math.max(0, now - start) / 900)
      setN(Math.round(value * (1 - (1 - t) ** 3)))
      if (t < 1) raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [seen, value])
  return (
    <div ref={ref} className="card p-5 text-center">
      <p className="font-display text-3xl font-bold text-primary lining-nums tabular-nums">{n}{suffix}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <SectionHeader label="About me" title="Shipping AI Products," accent="Not Prototypes">
        I combine founding-engineer ownership with hands-on technical leadership, taking AI and SaaS products from first scoping call to live system.
      </SectionHeader>
      <Reveal className="mx-auto mb-16 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => <Stat key={s.label} {...s} />)}
      </Reveal>
      <div className="grid gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative w-64 max-lg:mx-auto">
            <picture>
              <source srcSet="/ahmad-raza.webp" type="image/webp" />
              <img src="/ahmad-raza.jpg" width={720} height={800} loading="lazy" alt="Ahmad Raza Saleem, wearing glasses and a grey waistcoat" className="rounded-2xl border border-line" />
            </picture>
            <p className="card absolute -right-6 -bottom-4 flex items-center gap-2 px-3 py-2 text-sm"><LuMapPin className="text-primary" />Gujranwala, Pakistan</p>
          </div>
          <h3 className="mt-12 font-display text-2xl font-bold">My Journey</h3>
          <div className="mt-4 space-y-4 text-muted">
            <p>I studied Software Engineering at The University of Lahore, then spent two years at Recode Solutions shipping MERN applications across e-commerce, edtech and B2B SaaS.</p>
            <p>As a senior freelance developer I led enterprise projects and mentored junior engineers. Since 2024 I've worked with funded startups as a founding or lead engineer, building products such as Clara, an AI store manager with its own RAG pipeline, agent architecture and safety guardrails.</p>
            <p>I like owning the whole system: the data model, the API, the interface, the AI behind it and the deployment that keeps it running.</p>
          </div>
        </Reveal>
        <Reveal>
          <h3 className="font-display text-2xl font-bold">Career Timeline</h3>
          <ol className="relative mt-6 space-y-8 before:absolute before:top-2 before:bottom-8 before:left-5 before:w-px before:bg-line">
            {timeline.map((t) => (
              <li key={t.role} className="relative pl-16">
                <span className="absolute left-0 grid size-10 place-items-center rounded-lg border border-primary/40 bg-card text-primary">
                  {t.kind === 'work' ? <LuBriefcase /> : <LuGraduationCap />}
                </span>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <h4 className="font-semibold">{t.role}</h4>
                  <span className="chip">{t.date}</span>
                </div>
                <p className="text-sm text-primary">{t.org}</p>
                {t.points.length > 0 && <ul className="mt-2 space-y-1 text-sm text-muted">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
      <Reveal className="card mt-14 p-6 sm:p-8">
        <h3 className="text-sm font-semibold tracking-widest text-primary uppercase">Key Highlights</h3>
        <ul className="mt-4 grid gap-x-10 gap-y-3 md:grid-cols-2">
          {highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm text-muted"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />{h}</li>
          ))}
        </ul>
        <p className="sr-only">Based in {profile.location}</p>
      </Reveal>
    </section>
  )
}
