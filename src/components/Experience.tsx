import { Briefcase } from 'lucide-react'
import { experience } from '../data/experience'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Professional experience"
      description="Five-plus years at C-DAC, Hyderabad, delivering distributed applications for government and enterprise clients."
    >
      <ol className="relative space-y-12 border-l border-white/10 pl-8 sm:pl-10">
        {experience.map((role) => (
          <li key={role.title + role.period} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[49px] ${
                role.current
                  ? 'border-accent-violet bg-accent-violet/20 shadow-glow'
                  : 'border-white/20 bg-ink-800'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${role.current ? 'bg-accent-violet' : 'bg-slate-500'}`} />
            </span>

            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold text-white">{role.title}</h3>
                {role.current && (
                  <span className="chip border-emerald-400/30 bg-emerald-400/10 text-emerald-300">Current</span>
                )}
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase size={14} aria-hidden="true" />
                  {role.organization}, {role.location}
                </span>
                <span className="font-mono text-xs text-slate-500">{role.period}</span>
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {role.groups.map((g) => (
                  <article key={g.title} className="card p-5">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-accent-blue">{g.title}</h4>
                    <ul className="mt-3 space-y-2.5">
                      {g.items.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
