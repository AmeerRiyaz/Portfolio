import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile'

function RotatingFocus() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % profile.focusAreas.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [])

  return (
    <p className="flex items-center gap-2 font-mono text-sm text-slate-400" aria-live="off">
      <span className="text-accent-violet">&gt;</span>
      <span className="relative inline-flex h-6 items-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={profile.focusAreas[index]}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="text-slate-200"
          >
            {profile.focusAreas[index]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="animate-caret inline-block h-4 w-[2px] bg-accent-blue" aria-hidden="true" />
    </p>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-drift absolute -top-24 left-[8%] h-80 w-80 rounded-full bg-accent-violet/15 blur-[110px]" />
        <div
          className="animate-drift absolute top-40 right-[6%] h-72 w-72 rounded-full bg-accent-blue/15 blur-[110px]"
          style={{ animationDelay: '-9s' }}
        />
      </div>

      <div className="container-page relative">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } } }}
          className="max-w-4xl"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } } }} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="chip gap-2 border-accent-violet/30 bg-accent-violet/10 text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {profile.organizationShort}, Hyderabad
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin size={13} aria-hidden="true" />
              {profile.location}
            </span>
          </motion.div>

          <motion.h1 variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } }} className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
            {profile.name}
          </motion.h1>

          <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } } }} className="mt-4">
            <p className="text-lg font-medium text-accent-blue sm:text-xl">{profile.title}</p>
            <p className="mt-1 text-sm text-slate-400">{profile.tagline}</p>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.4 } } }} className="mt-5">
            <RotatingFocus />
          </motion.div>

          <motion.p variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } }} className="mt-8 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } }} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              Explore projects
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.email}`} className="btn-ghost"><Mail size={16} aria-hidden="true" />Contact me</a>
            <a href={profile.resume} download={profile.resumeFileName} className="btn-ghost">
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
            <div className="ml-1 flex items-center gap-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-slate-300 transition hover:border-accent-blue/50 hover:text-white"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-slate-300 transition hover:border-accent-blue/50 hover:text-white"
              >
                <Github size={18} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
