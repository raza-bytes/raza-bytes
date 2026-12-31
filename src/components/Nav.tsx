import { useEffect, useState } from 'react'
import { LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu'
import { profile } from '../data'
import { BotHead } from './Robot'

const links = ['home', 'about', 'skills', 'demo', 'projects', 'impact', 'contact']

function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const update = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const current = links.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * 0.4)
      setActive(atEnd ? 'contact' : (current ?? 'home'))
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [])
  return active
}

export function Nav() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? 'dark')

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* storage blocked: the choice lasts for this visit */ }
    setTheme(next)
  }

  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])

  const items = links.map((id) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}
      className={`rounded-full border px-3 py-1.5 font-mono text-sm capitalize transition ${active === id ? 'border-primary/40 bg-primary/15 text-primary' : 'border-transparent text-muted hover:text-fg'}`}>
      {id}
    </a>
  ))

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-lg">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-3 px-5 sm:px-8">
        <a href="#home" className="mr-auto flex items-center gap-2 font-display text-lg font-bold text-primary">
          <BotHead className="size-7" />{profile.name}
        </a>
        <nav aria-label="Main" className="hidden rounded-full border border-line bg-card p-1 min-[1100px]:flex">{items}</nav>
        <button type="button" onClick={toggleTheme} className="icon-btn" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <LuSun /> : <LuMoon />}
        </button>
        <a href="#contact" className="btn btn-primary hidden px-4 py-2 text-sm sm:inline-flex">Get In Touch</a>
        <button type="button" onClick={() => setOpen(!open)} className="icon-btn min-[1100px]:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <LuX /> : <LuMenu />}
        </button>
      </div>
      <div className="scroll-progress absolute bottom-0 left-0 h-0.5 w-full origin-left bg-primary" aria-hidden="true" />
      {open && <nav id="mobile-nav" aria-label="Main" className="grid gap-1 border-t border-line bg-bg p-4 min-[1100px]:hidden">{items}</nav>}
    </header>
  )
}
