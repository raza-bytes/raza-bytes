import { useState } from 'react'
import { LuPause, LuPlay } from 'react-icons/lu'
import { impact } from '../data'
import { BotHead } from './Robot'
import { SectionHeader } from './ui'

export function Impact() {
  const [paused, setPaused] = useState(false)
  return (
    <section id="impact" className="overflow-hidden py-24">
      <div className="px-5">
        <SectionHeader label="Impact" title="What the Work" accent="Delivered">Measured results from products I've built and led.</SectionHeader>
      </div>
      <div className="marquee-wrap mask-x-from-90% mask-x-to-100%">
        <div className={`marquee flex w-max ${paused ? 'paused' : ''}`}>
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy} className="flex">
              {impact.map((i) => (
                <li key={i.value} className="card mr-5 flex w-80 flex-col p-6">
                  <BotHead className="size-7 text-primary" />
                  <p className="mt-4 font-display text-2xl font-bold">{i.value}</p>
                  <p className="mt-2 mb-5 text-sm text-muted">{i.text}</p>
                  <p className="mt-auto text-sm font-semibold text-primary">{i.source}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="mt-10 flex items-center justify-center gap-3">
        <a href="#contact" className="btn btn-primary">Let's Work Together</a>
        <button type="button" className="icon-btn" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume scrolling cards' : 'Pause scrolling cards'}>{paused ? <LuPlay /> : <LuPause />}</button>
      </div>
    </section>
  )
}
