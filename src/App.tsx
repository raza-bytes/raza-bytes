import { LuArrowUp } from 'react-icons/lu'
import { About } from './components/About'
import { AgentDemo } from './components/AgentDemo'
import { ChatBot } from './components/ChatBot'
import { Contact } from './components/Contact'
import { Hero, Socials } from './components/Hero'
import { Impact } from './components/Impact'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { BotHead } from './components/Robot'
import { Skills } from './components/Skills'
import { Divider } from './components/ui'
import { profile } from './data'

/** Short boot screen. CSS removes it, so it can never block the page. */
function Boot() {
  return (
    <div className="boot pointer-events-none fixed inset-0 z-60 grid place-content-center justify-items-center gap-4 bg-bg text-primary" aria-hidden="true">
      <BotHead className="size-16" />
      <p className="font-mono text-sm">Booting raza-bytes</p>
      <span className="boot-bar h-0.5 w-40 bg-primary" />
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 pt-12 sm:px-8">
        <div>
          <p className="flex items-center gap-2 font-display text-lg font-bold text-primary"><BotHead />{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.title}</p>
        </div>
        <Socials />
        <a href="#home" className="btn px-4 py-2 text-sm"><LuArrowUp /> Back to top</a>
      </div>
      <p className="mx-auto max-w-7xl px-5 pt-10 pb-8 text-sm text-muted sm:px-8">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="btn btn-primary fixed top-3 left-3 z-70 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Boot />
      <div className="backdrop" aria-hidden="true" />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Skills />
        <Divider />
        <AgentDemo />
        <Divider />
        <Projects />
        <Divider />
        <Impact />
        <Divider />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </>
  )
}
