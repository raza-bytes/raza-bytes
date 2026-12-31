import { useState } from 'react'
import { skillGroups, skills } from '../data'
import { Filters, Reveal, SectionHeader } from './ui'

const CORE = 'Core'

export function Skills() {
  const [group, setGroup] = useState(CORE)
  const options = [
    { name: CORE, count: skills.filter((s) => s.core).length },
    ...skillGroups.map((g) => ({ name: g, count: skills.filter((s) => s.group === g).length })),
    { name: 'All', count: skills.length },
  ]
  const shown = skills.filter((s) => group === 'All' || (group === CORE ? s.core : s.group === group))

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeader label="Technical expertise" title="My Technical" accent="Arsenal">
        The tools I use to build AI systems and the products around them.
      </SectionHeader>
      <Filters label="Filter skills" options={options} value={group} onChange={setGroup} />
      <Reveal>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {shown.map(({ name, icon: Icon, color, core }) => (
            <li key={name} className="card relative flex flex-col items-center gap-3 px-3 py-7 text-center transition hover:-translate-y-1 hover:border-primary">
              {core && <span className="absolute top-2 left-2 rounded bg-primary/15 px-1.5 font-mono text-[11px] text-primary">CORE</span>}
              <Icon className="size-9" style={{ color }} aria-hidden="true" />
              <span className="text-sm font-medium">{name}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
