import { GraduationCap } from 'lucide-react'
import { education } from '../data/certifications'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <ol className="relative space-y-6 border-l border-white/10 pl-8 sm:pl-10">
        {education.map((e) => (
          <li key={e.degree} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[41px] top-5 flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-ink-800 sm:-left-[49px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
            </span>
            <Reveal>
              <article className="card flex gap-4 p-6">
                <div className="hidden h-fit rounded-xl border border-white/[0.08] bg-ink-800 p-3 text-accent-violet sm:block">
                  <GraduationCap size={22} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-500">{e.period}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{e.degree}</h3>
                  <p className="mt-1 text-sm text-slate-300">{e.institution}</p>
                  {e.detail && <p className="mt-0.5 text-sm text-slate-500">{e.detail}</p>}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
