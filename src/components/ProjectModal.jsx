import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react'
import { GitHubIcon } from './Icons'

export default function ProjectModal({ project, onClose }) {
  const shouldReduceMotion = useReducedMotion()
  const [previewIdx, setPreviewIdx] = useState(0)

  useEffect(() => {
    setPreviewIdx(0)
  }, [project])

  useEffect(() => {
    if (!project) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  const previews = project?.previews || []
  const currentPreview = previews[previewIdx]

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#E3E1DB] shadow-2xl p-6 sm:p-8 text-[#0E0E0E]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border mb-3 ${
                    project.isLive
                      ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                      : 'bg-[#F6F5F1] text-[#0E0E0E] border-[#E3E1DB]'
                  }`}
                >
                  {project.isLive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#10B981]"
                      aria-hidden="true"
                    />
                  )}
                  {project.statusBadge}
                </span>

                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-xl sm:text-2xl text-[#0E0E0E] leading-snug"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="shrink-0 p-2 rounded-full text-[#6B6B6B] hover:text-[#0E0E0E] hover:bg-[#F6F5F1] border border-[#E3E1DB] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {currentPreview && (
              <div className="mt-5 rounded-2xl bg-[#0B0B0D] border border-[#E3E1DB] overflow-hidden">
                <div className="px-3.5 py-2 bg-[#141417] border-b border-white/[0.1] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 overflow-x-auto">
                    {previews.map((item, idx) => (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setPreviewIdx(idx)}
                        className={`px-2.5 py-1 rounded-full text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                          idx === previewIdx
                            ? 'bg-white text-[#0E0E0E] font-medium'
                            : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {previews.length > 1 && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewIdx((i) => (i - 1 + previews.length) % previews.length)
                        }
                        aria-label="Previous screenshot"
                        className="p-1 rounded text-[#A1A1AA] hover:text-white hover:bg-white/[0.1]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewIdx((i) => (i + 1) % previews.length)}
                        aria-label="Next screenshot"
                        className="p-1 rounded text-[#A1A1AA] hover:text-white hover:bg-white/[0.1]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="aspect-[4/3] w-full overflow-hidden bg-[#09090B]">
                  <img
                    src={currentPreview.src}
                    alt={`${project.title} — ${currentPreview.label}`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            )}

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#4B5563]">
              {project.summary}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#6B6B6B] font-semibold mb-3">
                Key Highlights
              </h4>
              <ul className="space-y-3">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0E0E0E]">
                    <CheckCircle2
                      className="w-4 h-4 mt-1 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#6B6B6B] mb-3">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full text-xs font-mono text-[#0E0E0E] bg-[#F6F5F1] border border-[#E3E1DB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[#EFEFEF] flex flex-wrap items-center justify-end gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-[#0E0E0E] bg-[#F6F5F1] border border-[#E3E1DB] hover:border-[#0E0E0E] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>View on GitHub</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white bg-[#0E0E0E] hover:bg-[#2F55FF] transition-colors"
                >
                  <span>Visit Live Deployment</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-sm font-medium text-[#6B6B6B] hover:text-[#0E0E0E] border border-[#E3E1DB] hover:bg-[#F6F5F1] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
