import { Fragment, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Check, ExternalLink } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { GitHubIcon } from './Icons'

const MAX_VISIBLE_TAGS = 6

function FlowSteps({ steps, shouldReduceMotion }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {steps.map((step, idx) => (
        <Fragment key={step}>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono text-[#E4E4E7] bg-white/[0.06] border border-white/[0.12]">
            {step}
          </span>
          {idx < steps.length - 1 && (
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { opacity: [0.45, 1, 0.45] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, delay: idx * 0.2 }
              }
              className="text-[#A1A1AA]"
            >
              <ArrowRight className="w-3 h-3" />
            </motion.span>
          )}
        </Fragment>
      ))}
    </div>
  )
}

function FolderProjectCard({ project, index, shouldReduceMotion, onSelectProject }) {
  const [pageIdx, setPageIdx] = useState(0)
  const previews = project.previews || []
  const currentPreview = previews[pageIdx] || previews[0]
  const visibleTags = project.techStack.slice(0, MAX_VISIBLE_TAGS)
  const hiddenCount = Math.max(0, project.techStack.length - MAX_VISIBLE_TAGS)

  return (
    <motion.div
      id={`project-${project.id}`}
      data-project-id={project.id}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24"
    >
      {/* Top-Left Folder Tab Notch */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-t-2xl bg-[#18181B] text-[#D4D4D8] border border-b-0 border-white/[0.08] font-mono text-[11px]">
        <span className="text-[#9A9A9A]">0{index + 1}</span>
        <span>·</span>
        <span>{project.shortTitle}</span>
      </div>

      {/* Main Dark Folder Card */}
      <article
        onClick={() => onSelectProject(project)}
        className="group rounded-b-3xl rounded-tr-3xl bg-[#18181B] text-white border border-white/[0.08] shadow-[0_38px_75px_-34px_rgba(0,0,0,0.45)] overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-0.5"
      >
        {currentPreview && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="m-3 sm:m-4 rounded-2xl bg-[#0B0B0D] border border-white/[0.08] overflow-hidden"
          >
            <div className="px-3.5 py-2 bg-[#111114] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>

              {previews.length > 1 && (
                <div className="flex items-center gap-1 overflow-x-auto max-w-full">
                  {previews.map((item, idx) => {
                    const active = idx === pageIdx
                    return (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setPageIdx(idx)}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-[#0E0E0E] font-medium'
                            : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#09090B]">
              <img
                src={currentPreview.src}
                alt={`${project.title} — ${currentPreview.label}`}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        )}

        <div className="px-5 sm:px-7 pb-6 pt-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A1A1AA]">
            <span>{project.statusBadge}</span>
            {project.featured && (
              <>
                <span>·</span>
                <span className="text-[#3DDC84]">Featured</span>
              </>
            )}
          </div>

          <h3 className="mt-1.5 font-display font-semibold text-2xl sm:text-[1.65rem] text-white tracking-tight">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
            {project.summary}
          </p>

          {project.flow?.length > 0 && (
            <div className="mt-4">
              <FlowSteps steps={project.flow} shouldReduceMotion={shouldReduceMotion} />
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-[#E4E4E7] bg-white/[0.06] border border-white/[0.1]"
              >
                {tag}
              </span>
            ))}
            {hiddenCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-white bg-white/[0.12]">
                +{hiddenCount} more
              </span>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-6 pt-4 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-2.5"
          >
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-[#0E0E0E] bg-white hover:bg-[#F4F4F5] transition-colors cursor-pointer"
            >
              <span>Open Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-white bg-white/[0.08] border border-white/[0.14] hover:bg-white/[0.15] transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-white bg-[#2F55FF] hover:bg-[#1D4ED8] transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  )
}

export default function Projects({ onSelectProject }) {
  const shouldReduceMotion = useReducedMotion()
  const projects = portfolioData.projects
  const [activeId, setActiveId] = useState(projects[0]?.id || 'pricematrix')

  useEffect(() => {
    const updateActive = () => {
      const mid = window.innerHeight * 0.45
      for (const proj of projects) {
        const el = document.getElementById(`project-${proj.id}`)
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom >= mid * 0.4) {
          setActiveId(proj.id)
          break
        }
      }
    }
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [projects])

  const handleJump = (projectId) => {
    setActiveId(projectId)
    const target = document.getElementById(`project-${projectId}`)
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-[#FFFFFF] text-[#0E0E0E] border-t border-[#E3E1DB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Right Sticky Heading + Interactive Project Selector */}
        <div className="lg:col-span-5 lg:order-2 lg:sticky lg:top-28 lg:text-right">
          <h2 className="font-display font-semibold text-4xl sm:text-5xl tracking-tight text-[#0E0E0E]">
            Selected work
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#6B6B6B]">
            Three full-stack builds, from architecture to live deployment.
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9A9A]">
            SCROLL · OR TAP A PROJECT
          </p>

          <div
            aria-label="Project list"
            className="mt-7 flex flex-col lg:items-end gap-2.5"
          >
            {projects.map((proj, index) => {
              const active = proj.id === activeId
              const activeIndex = projects.findIndex((p) => p.id === activeId)
              const completed = index < activeIndex
              return (
                <div
                  key={proj.id}
                  onClick={() => handleJump(proj.id)}
                  className={`inline-flex items-center justify-between lg:justify-end gap-3 px-4 py-2.5 rounded-full border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0E0E0E] text-white border-[#0E0E0E] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.5)]'
                      : 'bg-white text-[#555555] border-[#E3E1DB] hover:border-[#0E0E0E] hover:text-[#0E0E0E]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium">
                    {active ? (
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : completed ? (
                      <Check className="w-3.5 h-3.5 text-[#0E0E0E]" aria-hidden="true" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5 text-[#9A9A9A]" aria-hidden="true" />
                    )}
                    <span>{proj.shortTitle}</span>
                  </span>

                  {active && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelectProject(proj)
                      }}
                      className="px-2.5 py-0.5 rounded-full bg-white text-[#0E0E0E] font-mono text-[10px] font-semibold hover:bg-[#E5E5E5] cursor-pointer"
                    >
                      Read details
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Left Folder-Tabbed Dark Project Cards */}
        <div className="lg:col-span-7 lg:order-1 space-y-12">
          {projects.map((project, index) => (
            <FolderProjectCard
              key={project.id}
              project={project}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
