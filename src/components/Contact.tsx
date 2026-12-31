import { useState, type SubmitEvent } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { LuArrowUpRight, LuCheck, LuCopy, LuMail, LuMapPin, LuPhone, LuSend } from 'react-icons/lu'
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

// Web3Forms access keys are public by design: they only allow sending to the key owner's inbox.
const formKey: string = import.meta.env.VITE_WEB3FORMS_KEY ?? '2342f681-7d65-4b1f-abab-052bf59c0dc9'

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: the address is still visible and linked */ }
  }
  return (
    <button type="button" onClick={copy} className="icon-btn ml-auto shrink-0" aria-label={copied ? 'Email copied' : 'Copy email address'}>
      {copied ? <LuCheck className="text-primary" /> : <LuCopy />}
    </button>
  )
}

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const send = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    if (formKey) {
      setStatus('sending')
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...Object.fromEntries(f), access_key: formKey, from_name: 'Portfolio website' }),
        })
        const result = await res.json()
        if (!res.ok || !result.success) throw new Error(result.message)
        form.reset()
        setStatus('sent')
      } catch {
        setStatus('failed')
      }
      return
    }
    // Without a key, hand the filled-in message to the visitor's email app.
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
            {formKey && <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />}
            <button className="btn btn-primary disabled:opacity-60" disabled={status === 'sending'}><LuSend /> {status === 'sending' ? 'Sending' : 'Send Message'}</button>
            <p role="status" className="text-sm text-muted">
              {!formKey && 'Opens in your email app, ready to send.'}
              {status === 'sent' && 'Message sent. I’ll reply by email.'}
              {status === 'failed' && `That didn’t send. Please email ${profile.email} instead.`}
            </p>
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
                  {label === 'Email' && <CopyEmail />}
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
