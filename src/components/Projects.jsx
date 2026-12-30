import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Bookmark, Check, ExternalLink } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { GitHubIcon } from './Icons'

const MAX_CARD_TAGS = 5

function FolderProjectCard({
  project,
  index,
  cardRef,
  veilRef,
  anchorRef,
  onSelectProject,
}) {
  const [pageIdx, setPageIdx] = useState(0)
  const previews = project.previews || []
  const currentPreview = previews[pageIdx] || previews[0]
  const visibleTags = project.techStack.slice(0, MAX_CARD_TAGS)
  const stickyTopPx = 78 + index * 12

  return (
    <>
      {/* Non-sticky anchor for accurate scroll-jump & progress tracking */}
      <div
        id={`project-${project.id}`}
        ref={anchorRef}
        className="h-px w-full pointer-events-none scroll-mt-24"
        aria-hidden="true"
      />

      {/* Sticky stack ONLY on mobile (< lg); normal flow scrolling up on desktop (>= lg) */}
      <div
        ref={cardRef}
        data-project-id={project.id}
        style={{
          '--sticky-top': `${stickyTopPx}px`,
          zIndex: 10 + index,
          transformOrigin: '50% 0%',
        }}
        className="sticky top-[var(--sticky-top)] lg:relative lg:top-auto pb-8 sm:pb-12 lg:pb-0 lg:mb-14 last:pb-0 last:lg:mb-0 will-change-transform"
      >
        <div className="relative max-w-[450px] lg:max-w-[495px] w-full mx-auto lg:mx-0">
          {/* Opaque white exit veil: fades card cleanly into white without exposing backdrop WORK through it */}
          <div
            ref={veilRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute -inset-2 z-30 rounded-3xl bg-[#FFFFFF]"
          />

          {/* Top-Left Folder Tab Notch */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-t-xl bg-[#18181B] text-[#D4D4D8] border border-b-0 border-white/[0.08] font-mono text-[11px]">
            <span className="text-[#9A9A9A]">0{index + 1}</span>
            <span>·</span>
            <span>{project.shortTitle}</span>
          </div>

          {/* Compact Dark Folder Card */}
          <article
            onClick={() => onSelectProject(project)}
            className="group rounded-b-3xl rounded-tr-3xl bg-[#18181B] text-white border border-white/[0.08] shadow-[0_32px_66px_-28px_rgba(0,0,0,0.46)] overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-0.5"
          >
            {currentPreview && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="m-2.5 sm:m-3 rounded-2xl bg-[#0B0B0D] border border-white/[0.08] overflow-hidden"
              >
                <div className="px-3 py-1.5 bg-[#111114] border-b border-white/[0.08] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                  </div>

                  {previews.length > 1 && (
                    <div className="flex items-center gap-1 overflow-x-auto max-w-full">
                      {previews.map((item, idx) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setPageIdx(idx)}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono whitespace-nowrap transition-colors cursor-pointer ${
                            idx === pageIdx
                              ? 'bg-white text-[#0E0E0E] font-medium'
                              : 'text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#09090B]">
                  <img
                    src={currentPreview.src}
                    alt={`${project.title} — ${currentPreview.label}`}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            )}

            {/* Minimal Bottom Bar */}
            <div className="px-4 sm:px-5 pb-4 pt-1.5">
              <div className="flex flex-wrap gap-1.5 mb-2">
                {visibleTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-full text-[10px] font-mono text-[#D4D4D8] bg-white/[0.06] border border-white/[0.09]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-white tracking-tight truncate">
                    {project.shortTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#B4B4BC] line-clamp-1">
                    {project.shortSummary || project.summary}
                  </p>
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="shrink-0 flex items-center gap-1.5"
                >
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.shortTitle} GitHub repository`}
                      className="w-8 h-8 rounded-full grid place-items-center text-white bg-white/[0.08] border border-white/[0.14] hover:bg-white/[0.18] transition-colors"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.shortTitle} Live demo`}
                      className="w-8 h-8 rounded-full grid place-items-center text-white bg-[#2F55FF] hover:bg-[#1D4ED8] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-[#0E0E0E] bg-white hover:bg-[#E4E4E7] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </>
  )
}

export default function Projects({ onSelectProject }) {
  const shouldReduceMotion = useReducedMotion()
  const projects = portfolioData.projects

  const cardRefs = useRef([])
  const veilRefs = useRef([])
  const anchorRefs = useRef([])
  const pillRefs = useRef([])

  const [activeIndex, setActiveIndex] = useState(0)
  const activeIdxRef = useRef(0)

  useEffect(() => {
    let rafId = 0
    let targetFloat = 0
    let smoothFloat = 0

    const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v))

    const updateFromScroll = () => {
      const anchors = anchorRefs.current
      const cards = cardRefs.current
      const isDesktop = window.innerWidth >= 1024
      const vh = window.innerHeight
      const focusY = vh * 0.28

      // 1. Continuous scroll progress across projects (0 .. N-1)
      const tops = anchors.map((el) => (el ? el.getBoundingClientRect().top : 0))
      if (tops.length > 1) {
        if (tops[0] >= focusY) {
          targetFloat = 0
        } else if (tops[tops.length - 1] <= focusY) {
          targetFloat = tops.length - 1
        } else {
          for (let i = 0; i < tops.length - 1; i++) {
            if (tops[i] <= focusY && tops[i + 1] >= focusY) {
              const span = Math.max(1, tops[i + 1] - tops[i])
              targetFloat = i + clamp((focusY - tops[i]) / span, 0, 1)
              break
            }
          }
        }
      }

      // 2. Smoothly lerp active float for the right-hand orbital arc pills
      smoothFloat = shouldReduceMotion ? targetFloat : smoothFloat + (targetFloat - smoothFloat) * 0.16
      const rounded = Math.round(smoothFloat)
      if (rounded !== activeIdxRef.current) {
        activeIdxRef.current = rounded
        setActiveIndex(rounded)
      }

      pillRefs.current.forEach((pill, i) => {
        if (!pill) return
        if (shouldReduceMotion) {
          pill.style.transform = `translate3d(0px, ${(i - rounded) * 58}px, 0px)`
          pill.style.opacity = '1'
          pill.style.filter = 'none'
          return
        }
        const d = i - smoothFloat
        const ad = Math.abs(d)
        const norm = Math.min(ad, 2) / 2
        const tx = -((1 - norm) ** 1.6 * 58)
        const ty = d * 60
        const sc = 1 - ad * 0.055
        pill.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0px) scale(${sc.toFixed(3)})`
        pill.style.opacity = `${clamp(1 - ad * 0.24, 0.34, 1).toFixed(3)}`
        pill.style.filter = ad > 1.45 ? `blur(${((ad - 1.45) * 1.4).toFixed(2)}px)` : 'none'
      })

      // 3. Card fade behavior (uses an opaque white inner veil so cards remain solid and WORK never bleeds through):
      //    - Desktop (>= lg): Previous card scrolls upward cleanly & fades into white as it climbs past the top line
      //    - Mobile (< lg): Sticky stack where next card glides over the previous card while it fades behind it
      if (!shouldReduceMotion) {
        if (isDesktop) {
          for (let i = 0; i < cards.length; i++) {
            const card = cards[i]
            const veil = veilRefs.current[i]
            if (!card) continue
            const rect = card.getBoundingClientRect()
            const fadeStart = 24
            const fadeSpan = Math.max(200, rect.height * 0.68)
            const exitProgress = clamp((fadeStart - rect.top) / fadeSpan, 0, 1)
            const scale = 1 - exitProgress * 0.055
            card.style.opacity = '1'
            card.style.transform = exitProgress > 0.002 ? `scale(${scale.toFixed(3)})` : 'none'
            if (veil) veil.style.opacity = (exitProgress * 0.94).toFixed(3)
          }
        } else {
          for (let i = 0; i < cards.length; i++) {
            const card = cards[i]
            const veil = veilRefs.current[i]
            if (!card) continue
            card.style.opacity = '1'
            if (i === cards.length - 1) {
              card.style.transform = 'none'
              if (veil) veil.style.opacity = '0'
              continue
            }
            const nextAnchor = anchors[i + 1]
            const currRect = card.getBoundingClientRect()
            if (!nextAnchor) continue
            const nextTop = nextAnchor.getBoundingClientRect().top
            const cardHeight = Math.max(260, currRect.height)
            const coverStart = currRect.top + cardHeight * 0.85
            const coverEnd = currRect.top + 14
            const overlap = clamp((coverStart - nextTop) / Math.max(120, coverStart - coverEnd), 0, 1)

            const scale = 1 - overlap * 0.085
            const yShift = -overlap * 14
            card.style.transform = `translate3d(0, ${yShift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`
            if (veil) veil.style.opacity = (overlap * 0.92).toFixed(3)
          }
        }
      }

      if (!shouldReduceMotion && Math.abs(targetFloat - smoothFloat) > 0.002) {
        rafId = requestAnimationFrame(updateFromScroll)
      }
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateFromScroll)
    }

    updateFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [projects.length, shouldReduceMotion])

  const handleJump = (index) => {
    const anchor = anchorRefs.current[index]
    if (!anchor) return
    const targetTop = window.scrollY + anchor.getBoundingClientRect().top - 104
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 py-24 sm:py-28 bg-[#FFFFFF] text-[#0E0E0E] border-t border-[#E3E1DB] overflow-x-clip"
    >
      {/* Stable Sticky Full-Width "WORK" Backdrop Behind All Section Content */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0"
      >
        <div className="sticky top-[74px] h-[calc(100vh-74px)] w-full flex items-start pt-4 sm:pt-8 lg:pt-0 lg:items-center justify-center overflow-hidden">
          <span
            style={{ fontFamily: 'var(--font-editorial)' }}
            className="font-extrabold uppercase tracking-[-0.03em] leading-none text-[clamp(68px,17.5vw,255px)] text-[#0E0E0E]/80"
          >
            WORK
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Right Sticky Kinetic Orbital Selector (Desktop) & Quick-Jump Tabs (Mobile) */}
        <div className="lg:col-span-5 lg:order-2 lg:sticky lg:top-[calc(50vh-115px)] lg:text-right">
          {/* Desktop Kinetic Curved Scroll Selector */}
          <div
            aria-label="Project scroll selector"
            className="hidden lg:block relative h-[210px] select-none"
          >
            {projects.map((proj, index) => {
              const active = index === activeIndex
              const completed = index < activeIndex
              return (
                <div
                  key={proj.id}
                  ref={(el) => {
                    pillRefs.current[index] = el
                  }}
                  style={{ top: '50%', right: 0, marginTop: '-22px', transformOrigin: '100% 50%' }}
                  onClick={() => handleJump(index)}
                  className={`absolute inline-flex items-center justify-end gap-3 px-4 py-2.5 rounded-full border transition-colors duration-200 cursor-pointer will-change-transform ${
                    active
                      ? 'bg-[#0E0E0E] text-white border-[#0E0E0E] shadow-[0_18px_36px_-14px_rgba(0,0,0,0.48)]'
                      : 'bg-white/95 backdrop-blur-md text-[#555555] border-[#E3E1DB] hover:border-[#0E0E0E] hover:text-[#0E0E0E]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium whitespace-nowrap">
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
                      className="px-2.5 py-0.5 rounded-full bg-white text-[#0E0E0E] font-mono text-[10px] font-semibold hover:bg-[#E5E5E5] cursor-pointer whitespace-nowrap"
                    >
                      Read details
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          {/* Mobile Compact Quick-Jump Strip */}
          <div className="flex lg:hidden flex-wrap justify-center gap-2">
            {projects.map((proj, index) => {
              const active = index === activeIndex
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => handleJump(index)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#0E0E0E] text-white border-[#0E0E0E] shadow-md'
                      : 'bg-white text-[#555555] border-[#E3E1DB] shadow-xs'
                  }`}
                >
                  <span>0{index + 1}</span>
                  <span>{proj.shortTitle}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Left Cards Column (Sticky stacking on mobile, upper-fade vertical scroll on desktop) */}
        <div className="lg:col-span-7 lg:order-1 relative pb-4 sm:pb-8 lg:pb-0">
          {projects.map((project, index) => (
            <FolderProjectCard
              key={project.id}
              project={project}
              index={index}
              cardRef={(el) => {
                cardRefs.current[index] = el
              }}
              veilRef={(el) => {
                veilRefs.current[index] = el
              }}
              anchorRef={(el) => {
                anchorRefs.current[index] = el
              }}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
