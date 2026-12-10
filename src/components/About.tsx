import {
  Boxes,
  Cloud,
  GitBranch,
  Network,
  Server,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { aboutHighlights, stats } from '../data/profile'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

const icons: Record<(typeof aboutHighlights)[number]['icon'], LucideIcon> = {
  architecture: Network,
  cloud: Cloud,
  kubernetes: Boxes,
  cicd: GitBranch,
  backend: Server,
  mentor: Users,
}

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Enterprise engineering, from architecture to automation"
      description="Over five years at C-DAC I have designed, deployed and automated distributed applications for government and enterprise clients, growing from Project Engineer to Senior Project Engineer."
    >
      <dl className="mb-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="card h-full p-5">
              <dt className="order-2 mt-1 text-xs leading-snug text-slate-500">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-gradient">{s.value}</dd>
            </div>
          </Reveal>
        ))}
      </dl>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {aboutHighlights.map((h, i) => {
          const Icon = icons[h.icon]
          return (
            <Reveal key={h.title} delay={(i % 3) * 0.07}>
              <article className="card group h-full p-6 transition duration-300 hover:border-accent-violet/30 hover:bg-ink-850">
                <div className="mb-4 inline-flex rounded-xl border border-white/[0.08] bg-ink-800 p-2.5 text-accent-violet transition group-hover:text-accent-blue">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-white">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{h.text}</p>
              </article>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-10">
        <div className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Progression at C-DAC</p>
            <p className="mt-2 text-lg font-semibold text-white">
              Project Engineer <span className="mx-2 text-accent-violet">→</span> Senior Project Engineer
            </p>
            <p className="mt-1 text-sm text-slate-400">
              From hands-on delivery and automation to owning architecture, design reviews and engineering standards.
            </p>
          </div>
          <div className="flex shrink-0 gap-6 font-mono text-xs text-slate-400">
            <div>
              <p className="text-slate-600">Jul 2021</p>
              <p className="text-slate-300">Project Engineer</p>
            </div>
            <div>
              <p className="text-slate-600">Oct 2026</p>
              <p className="text-slate-300">Senior Project Engineer</p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
