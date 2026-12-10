import { ArrowUpRight, BookOpen } from 'lucide-react'
import { publications } from '../data/publications'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

export function Publications() {
  return (
    <Section id="publications" eyebrow="Research & publications" title="Published research">
      <ul className="space-y-5">
        {publications.map((p) => (
          <li key={p.url}>
            <Reveal>
              <article className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="flex gap-4">
                  <div className="h-fit rounded-xl border border-white/[0.08] bg-ink-800 p-3 text-accent-blue">
                    <BookOpen size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                      Research paper · {p.venue}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-white">{p.title}</h3>
                  </div>
                </div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost shrink-0"
                  aria-label={`Read the publication: ${p.title} (opens in a new tab)`}
                >
                  Read the paper
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
