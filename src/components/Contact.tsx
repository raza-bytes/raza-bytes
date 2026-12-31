import type { SubmitEvent } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { LuArrowUpRight, LuMail, LuMapPin, LuPhone, LuSend } from 'react-icons/lu'
import { profile } from '../data'
import { Reveal, SectionHeader } from './ui'

const rows = [
  { icon: LuMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: LuPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replaceAll(' ', '')}` },
  { icon: LuMapPin, label: 'Location', value: profile.location },
]
const social = [
  { icon: FaLinkedinIn, label: 'LinkedIn', href: profile.linkedin },
  { icon: FaGithub, label: 'GitHub', href: profile.github },
]
const badge = 'grid size-9 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary'

export function Contact() {
  // There is no server: the form hands a filled-in message to the visitor's email app.
  const send = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}`
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(f.get('subject')))}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-24 sm:px-8">
      <SectionHeader label="Get in touch" title="Let's Build Something" accent="Intelligent">
        Have a product in mind, or an AI feature that needs to reach production? Tell me about it.
      </SectionHeader>
      <Reveal className="grid gap-6 md:grid-cols-[3fr_2fr]">
        <form onSubmit={send} className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
          <label className="text-sm font-medium">Name<input className="field" name="name" required autoComplete="name" placeholder="Your name" /></label>
          <label className="text-sm font-medium">Email<input className="field" name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
          <label className="text-sm font-medium sm:col-span-2">Subject<input className="field" name="subject" required placeholder="What's this about?" /></label>
          <label className="text-sm font-medium sm:col-span-2">Message<textarea className="field resize-y" name="message" rows={6} required placeholder="Tell me about your project" /></label>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button className="btn btn-primary"><LuSend /> Send Message</button>
            <p className="text-sm text-muted">Opens in your email app, ready to send.</p>
          </div>
        </form>
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-sm font-semibold tracking-widest text-primary uppercase">Contact</h3>
            <ul className="mt-4 space-y-4">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className={badge}><Icon /></span>
                  <div className="min-w-0 text-sm"><p className="text-muted">{label}</p>{href ? <a className="font-medium wrap-anywhere hover:text-primary" href={href}>{value}</a> : <p className="font-medium">{value}</p>}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h3 className="text-sm font-semibold tracking-widest text-primary uppercase">Connect</h3>
            <ul className="mt-4 space-y-4">
              {social.map(({ icon: Icon, label, href }) => (
                <li key={label}><a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-medium hover:text-primary"><span className={badge}><Icon /></span>{label}<LuArrowUpRight className="ml-auto" /></a></li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
