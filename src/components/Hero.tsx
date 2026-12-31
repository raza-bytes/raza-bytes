import { useEffect, useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { LuArrowDown, LuDownload, LuMail } from 'react-icons/lu'
import { profile } from '../data'
import { Robot } from './Robot'

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning!' : h < 18 ? 'Good afternoon!' : 'Good evening!'
}

const traces = ['M0 180H150L210 240V330H120', 'M0 560H150L240 470H330', 'M1440 150H1290L1230 210V320H1320', 'M1440 600H1290L1200 510H1110']

export function Socials() {
  return (
    <div className="flex gap-3">
      <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
      <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
      <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><LuMail /></a>
    </div>
  )
}

export function Hero() {
  const [role, setRole] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2800)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="home" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-12 text-center">
      <svg className="absolute inset-0 -z-1 hidden size-full text-primary lg:block" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
        {traces.map((d, i) => (
          <g key={d}>
            <path d={d} stroke="currentColor" opacity=".18" strokeWidth="1.500" />
            <path d={d} pathLength={254} className="signal" style={{ animationDelay: `${-i * 1.300}s` }} stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" />
          </g>
        ))}
      </svg>
      <div className="relative">
        <Robot className="w-32 sm:w-40" />
        <p className="absolute top-1 left-full -ml-2 rounded-xl rounded-bl-none border border-primary/40 bg-card px-3 py-1.5 text-sm font-medium whitespace-nowrap text-primary">{greeting()}</p>
      </div>
      <h1 className="mt-4 font-display text-[clamp(2.500rem,7.200vw,6rem)] leading-[1.080] font-bold">
        I'm<br /><span className="text-primary">{profile.name}</span>
      </h1>
      <p className="mt-5 h-8 text-xl font-medium text-muted sm:text-2xl">
        <span key={role} className="role inline-block text-fg">{profile.roles[role]}</span>
      </p>
      <p className="mt-5 max-w-2xl text-pretty text-muted sm:text-lg">
        I build AI products end to end: RAG pipelines, AI agents and multi-tenant SaaS platforms, from the data model to the cloud deployment. 5+ years, 20+ production systems shipped.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#contact" className="btn btn-primary">Get In Touch</a>
        <a href="#projects" className="btn">View My Work <LuArrowDown /></a>
        <a href={profile.cv} download className="btn"><LuDownload /> Download Resume</a>
      </div>
      <div className="mt-8"><Socials /></div>
    </section>
  )
}
