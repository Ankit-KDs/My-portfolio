import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCw } from 'lucide-react'
import SectionHeading from './SectionHeading'

const TAKES = [
  {
    id: 'paper-first',
    tag: 'MINDSET',
    tagColor: '#3DDC84',
    frontTitle: 'Pen & Paper > Jumping Straight Into an IDE',
    headline: '“A rough diagram on paper saves six hours of refactoring broken APIs.”',
    context:
      'Most race conditions and schema regrets happen when you start writing controllers before mapping state transitions and edge cases.',
    practiceTitle: 'How I apply it',
    practiceBody:
      'I sketch the request lifecycle, null checks, and database locks on dot-grid paper before writing a single class or SQL migration.',
    backAccent: '#2F55FF',
  },
  {
    id: 'deterministic-logic',
    tag: 'BACKEND',
    tagColor: '#60A5FA',
    frontTitle: 'Boring Reliability > Hype & Over-Engineering',
    headline: '“Predictable architecture scales ten times smoother than clever complexity.”',
    context:
      'In commercial systems, a clear monolith with clean boundaries, Flyway migrations, and predictable latency outperforms premature complexity.',
    practiceTitle: 'How I apply it',
    practiceBody:
      'Use explicit domain rules, BigDecimal precision for money math, and straightforward service layers anyone on the team can trace at 2 AM.',
    backAccent: '#0E0E0E',
  },
  {
    id: 'concurrency-proof',
    tag: 'CONCURRENCY',
    tagColor: '#F59E0B',
    frontTitle: 'Test With 50 Threads, Never Assume It Works',
    headline: '“If two users can hit the same promo or inventory row at once, prove it holds.”',
    context:
      'Happy-path tests pass cleanly with one request at a time—real production bugs appear under simultaneous load and database contention.',
    practiceTitle: 'How I apply it',
    practiceBody:
      'Enforce SQL row locks (SELECT ... FOR UPDATE), tune HikariCP pool sizes carefully, and benchmark latency and error rate with k6 scripts.',
    backAccent: '#18181B',
  },
  {
    id: 'clarity-first',
    tag: 'CODE CRAFT',
    tagColor: '#A78BFA',
    frontTitle: 'Readable Classes > Clever One-Liners',
    headline: '“Code is read twenty times more often than it is written.”',
    context:
      'Dense nested tricks slow down code reviews and hide subtle bugs—clear naming and shallow helper functions make maintenance effortless.',
    practiceTitle: 'How I apply it',
    practiceBody:
      'Keep methods focused on one responsibility, prefer early returns over deep nesting, and document why an invariant exists.',
    backAccent: '#2F55FF',
  },
]

export default function About() {
  const shouldReduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const current = TAKES[index]

  const goTo = (nextIdx) => {
    setFlipped(false)
    setIndex((nextIdx + TAKES.length) % TAKES.length)
  }

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F6F5F1] text-[#0E0E0E] border-t border-[#E3E1DB] overflow-x-clip"
    >
      <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeading
          mutedTitle="Unfiltered dev notes —"
          title="Strong opinions, built from debugging."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center max-w-6xl mx-auto">
          {/* Left Editorial Statement & Controls */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E3E1DB] text-xs font-medium text-[#0E0E0E] shadow-xs">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: current.tagColor }}
                aria-hidden="true"
              />
              <span>
                Take 0{index + 1} of 0{TAKES.length} · Click card to flip
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.24 }}
                className="space-y-4"
              >
                <h3 className="font-display font-semibold text-2xl sm:text-3xl lg:text-[2.1rem] tracking-tight leading-[1.14] text-[#0E0E0E]">
                  {current.headline}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#555555] max-w-xl">
                  {current.context}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Controls & Progress Dots */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0E0E0E] text-white text-xs font-medium hover:bg-[#262626] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <button
                type="button"
                onClick={() => goTo(index + 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#0E0E0E] border border-[#E3E1DB] text-xs font-medium hover:border-[#0E0E0E] transition-colors cursor-pointer"
              >
                <span>Next Take</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-1.5 ml-2" role="tablist" aria-label="Principle cards">
                {TAKES.map((item, i) => {
                  const active = i === index
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Show take ${i + 1}: ${item.tag}`}
                      onClick={() => goTo(i)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        active ? 'w-6 bg-[#0E0E0E]' : 'w-2 bg-[#D5D3CC] hover:bg-[#9A9A9A]'
                      }`}
                    />
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Stacked 3D Flip Deck */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[430px] h-[310px] sm:h-[330px] pt-3 pr-3 sm:pr-5">
              {/* Tilted Back Ghost Deck Cards */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-5 -translate-y-4 rotate-[6deg] scale-[0.93] rounded-3xl bg-[#DCD9D0] opacity-60 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 -translate-y-2 rotate-[3deg] scale-[0.97] rounded-3xl bg-[#CEC9BE] opacity-75 transition-transform duration-500"
              />

              {/* Interactive 3D Flippable Card Container */}
              <div
                style={{ perspective: '1200px' }}
                className="relative w-full h-full"
              >
                <motion.div
                  onClick={() => setFlipped((prev) => !prev)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={flipped}
                  aria-label={`${current.frontTitle} — click to flip card`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setFlipped((prev) => !prev)
                    }
                  }}
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                  }
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F55FF] rounded-3xl"
                >
                  {/* Front Face */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 rounded-3xl bg-[#0E0E0E] text-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_34px_65px_-28px_rgba(0,0,0,0.45)] border border-white/[0.08]"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#9A9AA4]">
                        0{index + 1} / 0{TAKES.length}
                      </span>
                      <span style={{ color: current.tagColor }} className="font-semibold tracking-wider">
                        {current.tag}
                      </span>
                    </div>

                    <h4 className="font-display font-semibold text-2xl sm:text-[1.7rem] tracking-tight leading-[1.15] text-white">
                      {current.frontTitle}
                    </h4>

                    <div className="pt-3.5 border-t border-white/[0.12] flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#A1A1AA]">
                        CLICK TO FLIP CARD
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#0E0E0E] text-[11px] font-semibold">
                        <span>Read Why</span>
                        <RotateCw className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  {/* Back Face */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      backgroundColor: current.backAccent,
                    }}
                    className="absolute inset-0 rounded-3xl text-white p-6 sm:p-7 flex flex-col justify-between shadow-[0_34px_65px_-28px_rgba(0,0,0,0.45)] border border-white/[0.14]"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-white/75">
                      <span>{current.practiceTitle.toUpperCase()}</span>
                      <span>
                        0{index + 1} / 0{TAKES.length}
                      </span>
                    </div>

                    <p className="font-display font-medium text-lg sm:text-xl leading-snug text-white">
                      {current.practiceBody}
                    </p>

                    <div className="pt-3.5 border-t border-white/[0.18] flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-white/75">
                        IN PRACTICE
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#0E0E0E] text-[11px] font-semibold">
                        <span>Flip Back</span>
                        <RotateCw className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
