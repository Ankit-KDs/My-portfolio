import { useEffect, useMemo, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const STATEMENT = 'i transform complex logic into production-ready systems'

// Deterministic per-character vertical direction and tilt seed so adjacent letters
// arc above and below the baseline symmetrically on entry without layout jitter.
function getCharSeed(index) {
  const dir = index % 2 === 0 ? 1 : -1
  const weight = 0.65 + ((index * 37) % 10) / 22
  return { dir, weight }
}

export default function About() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const trackRef = useRef(null)
  const charRefs = useRef([])

  const characters = useMemo(() => {
    return Array.from(STATEMENT).map((char, index) => ({
      char,
      index,
      ...getCharSeed(index),
    }))
  }, [])

  useEffect(() => {
    if (shouldReduceMotion) return undefined

    let rafId = 0
    let targetProgress = 0
    let currentProgress = 0
    let trackWidth = 0
    let stageWidth = 0
    let charOffsets = []

    const measure = () => {
      if (!stageRef.current || !trackRef.current) return
      stageWidth = stageRef.current.clientWidth
      trackWidth = trackRef.current.scrollWidth
      charOffsets = charRefs.current.map((el) => (el ? el.offsetLeft + el.offsetWidth * 0.5 : 0))
    }

    const computeScrollProgress = () => {
      const section = sectionRef.current
      if (!section) return 0
      const rect = section.getBoundingClientRect()
      const stickyOffset = window.innerWidth >= 640 ? 74 : 64
      const scrollable = Math.max(section.offsetHeight - (window.innerHeight - stickyOffset), 1)
      const scrolled = stickyOffset - rect.top
      return Math.min(Math.max(scrolled / scrollable, 0), 1)
    }

    const renderFrame = () => {
      targetProgress = computeScrollProgress()
      const delta = targetProgress - currentProgress
      currentProgress += Math.abs(delta) < 0.0005 ? delta : delta * 0.14

      if (trackRef.current && stageWidth > 0 && trackWidth > 0) {
        const startX = stageWidth * 0.88
        const endX = -(trackWidth + stageWidth * 0.06)
        const translateX = startX + (endX - startX) * currentProgress

        // Subtle lift right at the tail end (progress > 0.86) before Contact arrives
        const exitLiftProgress = Math.max((currentProgress - 0.86) / 0.14, 0)
        const liftY = -(exitLiftProgress * exitLiftProgress) * 44
        const trackOpacity = Math.max(1 - exitLiftProgress * 0.55, 0)

        trackRef.current.style.transform = `translate3d(${translateX.toFixed(2)}px, ${liftY.toFixed(2)}px, 0)`
        trackRef.current.style.opacity = trackOpacity.toFixed(3)

        // Per-character vertical arc & tilt as glyphs enter from the right edge,
        // snapping cleanly onto the horizontal baseline across center.
        const entryThreshold = stageWidth * 0.7
        const entrySpan = Math.max(stageWidth * 0.3, 1)
        const exitThreshold = stageWidth * 0.14
        const exitSpan = Math.max(stageWidth * 0.22, 1)

        for (let i = 0; i < charRefs.current.length; i += 1) {
          const el = charRefs.current[i]
          if (!el) continue

          const { dir, weight } = characters[i]
          const charScreenX = translateX + (charOffsets[i] ?? 0)

          if (charScreenX > entryThreshold) {
            const t = Math.min((charScreenX - entryThreshold) / entrySpan, 1.35)
            const curve = t * t
            const y = dir * weight * curve * 78
            const rot = dir * weight * curve * 9
            const blur = Math.min(curve * 1.4, 2.2)
            el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`
            el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : 'none'
          } else if (charScreenX < exitThreshold) {
            const t = Math.min((exitThreshold - charScreenX) / exitSpan, 1.2)
            const curve = t * t
            const y = -curve * (18 + weight * 12)
            const blur = Math.min(curve * 2.4, 3.2)
            el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`
            el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : 'none'
          } else {
            el.style.transform = 'translate3d(0, 0, 0)'
            el.style.filter = 'none'
          }
        }
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    measure()
    window.addEventListener('resize', measure, { passive: true })
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure)
    }
    rafId = requestAnimationFrame(renderFrame)

    return () => {
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(rafId)
    }
  }, [characters, shouldReduceMotion])

  if (shouldReduceMotion) {
    return (
      <section
        id="showcase"
        aria-label="Work philosophy"
        className="py-24 sm:py-32 px-6 bg-[#FFFFFF] text-[#0E0E0E] select-none"
      >
        <div className="max-w-5xl mx-auto">
          <p className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-[-0.04em] text-[#0E0E0E]">
            {STATEMENT}
          </p>
        </div>
      </section>
    )
  }

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="Work philosophy"
      className="relative bg-[#FFFFFF] text-[#0E0E0E] min-h-[220vh] sm:min-h-[260vh] overflow-x-clip select-none"
    >
      <div
        ref={stageRef}
        className="sticky top-[64px] sm:top-[74px] h-[calc(100vh-64px)] sm:h-[calc(100vh-74px)] flex items-center overflow-hidden"
      >
        <p
          ref={trackRef}
          className="inline-flex items-baseline whitespace-nowrap font-display font-bold text-[15vw] sm:text-[11vw] lg:text-[9.2vw] leading-none tracking-[-0.04em] text-[#0E0E0E] will-change-transform"
        >
          {characters.map(({ char, index }) => (
            <span
              key={index}
              ref={(el) => {
                charRefs.current[index] = el
              }}
              className={
                char === ' '
                  ? 'inline-block w-[0.28em] will-change-transform'
                  : 'inline-block will-change-transform'
              }
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
