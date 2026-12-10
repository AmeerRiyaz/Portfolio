import { Award, ArrowUpRight } from 'lucide-react'
import { certifications } from '../data/certifications'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Verified credentials"
      description="Each certification links to its public verification badge."
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {certifications.map((c, i) => (
          <li key={c.short}>
            <Reveal delay={i * 0.07} className="h-full">
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.name}, verify credential (opens in a new tab)`}
                className="card group relative flex h-full flex-col overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-accent-violet/40 hover:shadow-glow"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-violet/10 blur-2xl transition group-hover:bg-accent-blue/20"
                />
                <div className="mb-5 flex items-center justify-between">
                  <span className="rounded-xl border border-white/[0.08] bg-ink-800 p-2.5 text-accent-violet">
                    <Award size={22} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-slate-500">{c.short}</span>
                </div>
                <h3 className="text-base font-semibold leading-snug text-white">{c.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{c.issuer}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-accent-blue">
                  Verify credential
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
