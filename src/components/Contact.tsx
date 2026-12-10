import { Download, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal } from './ui/Reveal'
import { Section } from './ui/Section'

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, icon: Phone, external: false },
  { label: 'LinkedIn', value: 'in/ameer-riyaz', href: profile.linkedin, icon: Linkedin, external: true },
  { label: 'GitHub', value: 'AmeerRiyaz', href: profile.github, icon: Github, external: true },
]

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Contact"
      description="Open to conversations about cloud infrastructure, DevOps and platform engineering, and distributed application work."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {channels.map((c, i) => {
          const Icon = c.icon
          return (
            <Reveal key={c.label} delay={i * 0.05}>
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="card group flex items-center gap-4 p-5 transition duration-300 hover:border-accent-violet/40 hover:bg-ink-850"
              >
                <span className="rounded-xl border border-white/[0.08] bg-ink-800 p-3 text-accent-violet transition group-hover:text-accent-blue">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs uppercase tracking-wider text-slate-500">
                    {c.label}
                  </span>
                  <span className="block truncate text-sm font-medium text-slate-100">{c.value}</span>
                  {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                </span>
              </a>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-8">
        <div className="card flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Email is the quickest way to reach me. My resume has the full detail of my experience and education.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              <Mail size={16} aria-hidden="true" />
              Send an email
            </a>
            <a href={profile.resume} download={profile.resumeFileName} className="btn-ghost">
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
