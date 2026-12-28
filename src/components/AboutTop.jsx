import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export default function AboutTop() {
  const wrapRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start'],
  })

  // Hinged 3D wings swing smoothly open as you scroll down from Hero,
  // then fade out cleanly so the inner bio stage sits completely unobstructed.
  const leftSwing = useTransform(scrollYProgress, [0.1, 0.44], [0, -108])
  const rightSwing = useTransform(scrollYProgress, [0.1, 0.44], [0, 108])
  const doorOpacity = useTransform(scrollYProgress, [0.36, 0.46], [1, 0])
  const innerScale = useTransform(scrollYProgress, [0.12, 0.44], [0.9, 1])
  const innerOpacity = useTransform(scrollYProgress, [0.12, 0.36], [0.4, 1])
  const contentLift = useTransform(scrollYProgress, [0.14, 0.44], [28, 0])

  return (
    <section
      id="about"
      aria-label="About Ankit Kumar"
      className="py-12 sm:py-20 px-5 sm:px-8 lg:px-12 bg-[#FFFFFF] text-[#0E0E0E] border-b border-[#E3E1DB]/60 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto">
        <div ref={wrapRef} className="min-h-[145vh] sm:min-h-[160vh] relative">
          <div className="sticky top-[84px] sm:top-[92px] h-[calc(100vh-108px)] max-h-[540px] flex flex-col justify-center">
            <div
              className="relative flex-1 rounded-3xl border border-[#E3E1DB] overflow-hidden bg-[#0B0C0F]"
              style={{ perspective: '1600px' }}
            >
              {/* Inner Obsidian About Chamber */}
              <motion.div
                style={
                  shouldReduceMotion
                    ? undefined
                    : { scale: innerScale, opacity: innerOpacity }
                }
                className="absolute inset-0 p-6 sm:p-12 flex flex-col justify-between text-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-emerald-400">
                  <span>ABOUT · ANKIT KUMAR</span>
                  <span className="text-white/60">INDIA · OPEN TO RELOCATION &amp; REMOTE</span>
                </div>

                <motion.div
                  style={shouldReduceMotion ? undefined : { y: contentLift }}
                  className="max-w-3xl my-auto py-3 space-y-4"
                >
                  <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08]">
                    I enjoy turning complex problems into{' '}
                    <span className="text-emerald-400">clean, reliable software.</span>
                  </h2>
                  <p className="text-sm sm:text-base lg:text-[1.05rem] text-white/75 leading-relaxed max-w-2xl">
                    I&apos;m a Java Backend and Full-Stack Developer focused on structured system design, clear API boundaries, and working through algorithmic logic and edge cases upfront—before writing code. Currently targeting entry-level Software Engineer (SDE) and Java Backend Developer roles.
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 pt-4 border-t border-white/12">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-400 mb-0.5">
                      01 · Approach
                    </p>
                    <p className="text-xs sm:text-sm text-white/85">
                      Edge cases &amp; clarity first
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-400 mb-0.5">
                      02 · Focus
                    </p>
                    <p className="text-xs sm:text-sm text-white/85">
                      Clean backend architecture
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-400 mb-0.5">
                      03 · Target
                    </p>
                    <p className="text-xs sm:text-sm text-white/85">
                      SDE &amp; Java Backend roles
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Left 3D Hinged Wing */}
              <motion.div
                aria-hidden="true"
                style={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        rotateY: leftSwing,
                        opacity: doorOpacity,
                        transformOrigin: 'left center',
                      }
                }
                className="absolute inset-y-0 left-0 w-1/2 bg-[#FFFFFF] border-r border-[#E3E1DB] flex items-center justify-end pr-3 sm:pr-10 z-20 pointer-events-none shadow-[18px_0_40px_rgba(0,0,0,0.3)] select-none"
              >
                <span className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-[#0E0E0E]">
                  ABOUT
                </span>
              </motion.div>

              {/* Right 3D Hinged Wing */}
              <motion.div
                aria-hidden="true"
                style={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        rotateY: rightSwing,
                        opacity: doorOpacity,
                        transformOrigin: 'right center',
                      }
                }
                className="absolute inset-y-0 right-0 w-1/2 bg-[#FFFFFF] border-l border-[#E3E1DB] flex items-center justify-start pl-3 sm:pl-10 z-20 pointer-events-none shadow-[-18px_0_40px_rgba(0,0,0,0.3)] select-none"
              >
                <span className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-[#6B6B6B]">
                  ME
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
