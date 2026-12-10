import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ExternalLink, Lock } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

function Diagram({ nodes }: { nodes: string[] }) {
  return (
    <figure aria-label="Architecture overview" className="rounded-xl border border-white/[0.07] bg-ink-950/70 p-4">
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {nodes.map((n, i) => (
          <li key={n} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
            <span className="w-full rounded-lg border border-accent-violet/25 bg-accent-violet/[0.07] px-3 py-2.5 text-center font-mono text-[12px] leading-snug text-slate-200">
              {n}
            </span>
            {i < nodes.length - 1 && (
              <span aria-hidden="true" className="text-accent-blue md:-mx-1">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-center text-[11px] text-slate-600">
        Simplified, illustrative flow. Project specifics are confidential.
      </figcaption>
    </figure>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)
  const panelId = `project-${project.id}`

  return (
    <motion.article
      layout="position"
      className={`card overflow-hidden transition-colors duration-300 ${
        open ? 'border-accent-violet/35 shadow-glow' : 'hover:border-white/15'
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="group flex min-h-11 w-full items-start gap-4 p-5 text-left transition-colors hover:bg-white/[0.02] focus-visible:bg-white/[0.03] sm:gap-5 sm:p-8"
      >
        <span className="font-mono text-sm text-accent-violet">{project.number}</span>
        <span className="flex-1">
          <span className="block text-xl font-semibold text-white group-hover:text-accent-blue">{project.title}</span>
          <span className="mt-2 block text-sm leading-relaxed text-slate-400">{project.summary}</span>
          <span className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="chip text-slate-500">+{project.technologies.length - 5}</span>
            )}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          size={20}
          className={`mt-1 shrink-0 text-slate-500 transition-transform duration-300 ${open ? 'rotate-180 text-accent-violet' : ''}`}
        />
        <span className="sr-only">{open ? 'Collapse details' : 'Expand details'}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="space-y-8 border-t border-white/[0.06] p-6 sm:p-8">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-blue">The problem</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.problem}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-blue">Architecture</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.architecture}</p>
                </div>
              </div>

              <Diagram nodes={project.diagram} />

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-blue">My contributions</h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.contributions.map((c) => (
                      <li key={c} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent-blue">Technologies</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-6">
                {project.repoUrl ? (
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5">
                    <ExternalLink size={15} aria-hidden="true" />
                    View repository
                  </a>
                ) : (
                  <p className="inline-flex items-center gap-2 text-xs text-slate-500">
                    <Lock size={14} aria-hidden="true" />
                    Source and demo are private (government and enterprise work). Details available on request.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

export function Projects() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Cloud', 'Kubernetes', 'Backend', 'Blockchain']
  const filteredProjects = useMemo(() => projects.filter((project) => {
    if (filter === 'All') return true
    const text = `${project.title} ${project.summary} ${project.technologies.join(' ')}`.toLowerCase()
    return text.includes(filter.toLowerCase()) || (filter === 'Kubernetes' && text.includes('gitops'))
  }), [filter])

  return (
    <Section
      id="work"
      eyebrow="Featured engineering work"
      title="Engineering case studies"
      description="Four areas of delivery drawn from my work at C-DAC. Client and project names stay confidential, so each case study focuses on the engineering approach."
    >
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by area">
        {filters.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}
            className={`min-h-11 rounded-full border px-4 text-sm transition focus-visible:outline ${filter === item ? 'border-accent-violet/50 bg-accent-violet/15 text-white' : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'}`}>
            {item}
          </button>
        ))}
        <span className="self-center text-xs text-slate-500" aria-live="polite">{filteredProjects.length} case {filteredProjects.length === 1 ? 'study' : 'studies'}</span>
      </div>
      <div className="space-y-5">
        <AnimatePresence mode="popLayout">
        {filteredProjects.map((p, i) => (
          <motion.div key={p.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <Reveal delay={i * 0.04}>
            <ProjectCard project={p} />
            </Reveal>
          </motion.div>
        ))}
        </AnimatePresence>
      </div>
    </Section>
  )
}
