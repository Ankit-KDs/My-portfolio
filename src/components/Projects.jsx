import { Fragment, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { GitHubIcon } from './Icons'
import MagneticButton from './MagneticButton'
import SectionHeading from './SectionHeading'

const MAX_VISIBLE_TAGS = 6

function FlowSteps({ steps, shouldReduceMotion }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {steps.map((step, idx) => (
        <Fragment key={step}>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-[#111827] bg-[#FAF8F5] border border-[#1E3A8A]/20">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#EA580C]"
              aria-hidden="true"
            />
            {step}
          </span>
          {idx < steps.length - 1 && (
            <motion.span
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { opacity: [0.45, 1, 0.45], x: [0, 2, 0] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 1.8,
                      repeat: Infinity,
                      delay: idx * 0.25,
                      ease: 'easeInOut',
                    }
              }
              className="text-[#1E3A8A]"
            >
              <ArrowRight className="w-3 h-3" />
            </motion.span>
          )}
        </Fragment>
      ))}
    </div>
  )
}

function CenterShowcaseCard({ project, shouldReduceMotion, onSelectProject }) {
  const [pageIdx, setPageIdx] = useState(0)
  const previews = project.previews || []
  const currentPreview = previews[pageIdx] || previews[0]
  const visibleTags = project.techStack.slice(0, MAX_VISIBLE_TAGS)
  const hiddenCount = Math.max(0, project.techStack.length - MAX_VISIBLE_TAGS)

  useEffect(() => {
    setPageIdx(0)
  }, [project.id])

  return (
    <article
      onClick={() => onSelectProject(project)}
      className="group relative rounded-2xl bg-white border border-[#1E3A8A]/25 shadow-[0_24px_60px_-16px_rgba(17,24,39,0.18),0_0_32px_rgba(30,58,138,0.10)] overflow-hidden cursor-pointer"
    >
      {/* Glossy / Shiny Screenshot Frame (ONLY on the front active dashboard) */}
      {currentPreview && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative bg-[#070A12] border-b border-[#1E3A8A]/15"
        >
          {/* Top bar with page tabs */}
          <div className="relative z-20 px-3.5 py-2.5 bg-[#0F172A] border-b border-white/[0.1] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/85" />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto">
              {previews.map((item, idx) => {
                const active = idx === pageIdx
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setPageIdx(idx)}
                    className={`px-2.5 py-0.5 rounded text-[11px] font-mono whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Shiny glossy dashboard viewport */}
          <div
            onClick={() => onSelectProject(project)}
            className="relative aspect-[2/1] w-full overflow-hidden bg-[#070A12]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentPreview.src}
                src={currentPreview.src}
                alt={`${project.title} ${currentPreview.label}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="w-full h-full object-contain select-none"
              />
            </AnimatePresence>

            {/* Glossy diagonal glass reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0.06)_24%,transparent_52%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
            />
            {!shouldReduceMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg] translate-x-[-100%] group-hover:translate-x-[360%] transition-transform duration-1000 ease-out"
              />
            )}
          </div>
        </div>
      )}

      {/* Details body */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-medium whitespace-nowrap border ${
              project.isLive
                ? 'bg-[#059669]/10 text-[#047857] border-[#059669]/30'
                : project.githubUrl
                  ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]/25'
                  : 'bg-[#EA580C]/10 text-[#C2410C] border-[#EA580C]/25'
            }`}
          >
            {project.isLive && (
              <span
                className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#10B981]"
                aria-hidden="true"
              />
            )}
            {project.statusBadge}
          </span>

          {project.featured && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider text-[#EA580C] bg-[#EA580C]/10 border border-[#EA580C]/25">
              Featured
            </span>
          )}
        </div>

        <h3 className="font-display font-semibold text-xl text-[#111827] leading-snug">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#4B5563] line-clamp-3">
          {project.summary}
        </p>

        {project.flow && (
          <div className="mt-4">
            <FlowSteps steps={project.flow} shouldReduceMotion={shouldReduceMotion} />
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTags.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[11px] font-mono text-[#374151] bg-[#FAF8F5] border border-[#1E3A8A]/12"
            >
              {tech}
            </span>
          ))}
          {hiddenCount > 0 && (
            <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium text-[#1E3A8A] bg-[#1E3A8A]/10 border border-[#1E3A8A]/20">
              +{hiddenCount} more
            </span>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-[#1E3A8A]/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelectProject(project)
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:text-[#EA580C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] rounded"
          >
            <span>Open Details</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <MagneticButton>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#111827] bg-[#FAF8F5] border border-[#1E3A8A]/20 hover:border-[#1E3A8A]/50 transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </MagneticButton>
            )}

            {project.liveUrl && (
              <MagneticButton>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] hover:brightness-110 transition-all"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </MagneticButton>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function SidePreviewCard({ project, onFocus }) {
  const homeImg = project.previews?.[0]
  return (
    <button
      type="button"
      onClick={onFocus}
      aria-label={`Focus ${project.title}`}
      className="w-full text-left rounded-2xl bg-white/95 border border-[#1E3A8A]/15 hover:border-[#EA580C]/45 overflow-hidden shadow-lg shadow-[#111827]/10 transition-colors cursor-pointer"
    >
      {homeImg && (
        <div className="aspect-[2/1] w-full overflow-hidden bg-[#070A12] border-b border-[#1E3A8A]/10">
          <img
            src={homeImg.src}
            alt={project.title}
            className="w-full h-full object-contain brightness-95"
          />
        </div>
      )}
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-sm text-[#111827] truncate">
            {project.shortTitle || project.title}
          </h3>
          <p className="text-xs font-mono text-[#4B5563] mt-0.5 truncate">
            {project.statusBadge}
          </p>
        </div>
        <span className="shrink-0 text-xs font-mono font-semibold text-[#1E3A8A]">
          Focus →
        </span>
      </div>
    </button>
  )
}

export default function Projects({ onSelectProject }) {
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const projects = portfolioData.projects
  const total = projects.length

  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total)
  const goNext = () => setActiveIndex((i) => (i + 1) % total)

  const getRelativeOffset = (idx) => {
    const diff = (idx - activeIndex + total) % total
    if (diff === 0) return 0
    if (diff === 1) return 1
    if (diff === total - 1) return -1
    return 2
  }

  return (
    <section id="projects" className="py-16 sm:py-20 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          subtitle="Click a side project to bring it into focus, or click the active card to open full details."
        />

        {/* Project selector pills */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 relative z-40">
          <div className="flex flex-wrap items-center gap-2">
            {projects.map((proj, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] text-white shadow-md shadow-[#1E3A8A]/20'
                      : 'bg-white text-[#4B5563] border border-[#1E3A8A]/15 hover:text-[#111827]'
                  }`}
                >
                  0{idx + 1} · {proj.shortTitle || proj.title}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="p-2 rounded-lg bg-white border border-[#1E3A8A]/15 text-[#374151] hover:text-[#1E3A8A] hover:border-[#1E3A8A]/45 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="p-2 rounded-lg bg-white border border-[#1E3A8A]/15 text-[#374151] hover:text-[#1E3A8A] hover:border-[#1E3A8A]/45 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* DESKTOP (lg+): 3D Panoramic Coverflow Carousel */}
        <div
          className="hidden lg:flex relative items-center justify-center py-2"
          style={{ perspective: '1400px' }}
        >
          {projects.map((project, idx) => {
            const rel = getRelativeOffset(idx)
            const isCenter = rel === 0
            const isHiddenBack = rel === 2

            return (
              <motion.div
                key={project.id}
                animate={
                  isHiddenBack
                    ? {
                        x: 0,
                        scale: 0.72,
                        rotateY: 0,
                        opacity: 0,
                        zIndex: 0,
                      }
                    : shouldReduceMotion
                      ? {
                          x: rel * 380,
                          scale: isCenter ? 1 : 0.84,
                          opacity: isCenter ? 1 : 0.62,
                          zIndex: isCenter ? 30 : 10,
                        }
                      : {
                          x: rel * 380,
                          scale: isCenter ? 1 : 0.84,
                          rotateY: rel * -20,
                          opacity: isCenter ? 1 : 0.68,
                          zIndex: isCenter ? 30 : 10,
                        }
                }
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                style={{
                  transformStyle: 'preserve-3d',
                  pointerEvents: isHiddenBack ? 'none' : 'auto',
                }}
                aria-hidden={isHiddenBack}
                className={
                  isCenter
                    ? 'relative w-[640px] xl:w-[680px]'
                    : 'absolute w-[350px] xl:w-[380px]'
                }
              >
                {isCenter ? (
                  <CenterShowcaseCard
                    project={project}
                    shouldReduceMotion={shouldReduceMotion}
                    onSelectProject={onSelectProject}
                  />
                ) : (
                  <SidePreviewCard
                    project={project}
                    onFocus={() => setActiveIndex(idx)}
                  />
                )}
              </motion.div>
            )
          })}
        </div>

        {/* MOBILE / TABLET (< lg): Clean non-3D active showcase card */}
        <div className="lg:hidden">
          <CenterShowcaseCard
            project={projects[activeIndex]}
            shouldReduceMotion={shouldReduceMotion}
            onSelectProject={onSelectProject}
          />
        </div>
      </div>
    </section>
  )
}
