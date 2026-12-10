import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { skillCategories } from '../data/skills'
import { Section } from './ui/Section'

export function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id)
  const active = skillCategories.find((c) => c.id === activeId) ?? skillCategories[0]
  const ActiveIcon = active.icon

  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="A platform engineer's toolkit"
      description="Select a category to see the technologies I work with. Cloud, DevOps and platform engineering come first; blockchain is an additional specialization."
    >
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div
          role="tablist"
          aria-label="Skill categories"
          aria-orientation="vertical"
          className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {skillCategories.map((c) => {
            const Icon = c.icon
            const selected = c.id === activeId
            return (
              <button
                key={c.id}
                role="tab"
                id={`tab-${c.id}`}
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${c.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(c.id)}
                onKeyDown={(e) => {
                  const i = skillCategories.findIndex((x) => x.id === activeId)
                  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                    e.preventDefault()
                    const next = skillCategories[(i + 1) % skillCategories.length].id
                    setActiveId(next)
                    document.getElementById(`tab-${next}`)?.focus()
                  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                    e.preventDefault()
                    const prev = skillCategories[(i - 1 + skillCategories.length) % skillCategories.length].id
                    setActiveId(prev)
                    document.getElementById(`tab-${prev}`)?.focus()
                  }
                }}
                className={`flex min-h-11 shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition lg:shrink ${
                  selected
                    ? 'border-accent-violet/40 bg-accent-violet/10 text-white shadow-glow'
                    : 'border-white/[0.06] bg-ink-900/60 text-slate-400 hover:border-white/15 hover:text-slate-200'
                }`}
              >
                <Icon size={17} aria-hidden="true" className={selected ? 'text-accent-violet' : ''} />
                <span className="whitespace-nowrap lg:whitespace-normal">{c.name}</span>
              </button>
            )
          })}
        </div>

        <div className="card min-h-[320px] p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              tabIndex={0}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex items-start gap-4">
                <div className="rounded-xl border border-white/[0.08] bg-ink-800 p-3 text-accent-blue">
                  <ActiveIcon size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{active.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{active.blurb}</p>
                </div>
              </div>

              <ul className="mt-8 flex flex-wrap gap-2.5">
                {active.skills.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.015, duration: 0.2 }}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 font-mono text-[13px] text-slate-200"
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
