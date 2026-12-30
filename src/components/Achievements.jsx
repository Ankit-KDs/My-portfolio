import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Award, ExternalLink, Trophy } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { LeetCodeIcon } from './Icons'
import SectionHeading from './SectionHeading'

const iconMap = {
  'nptel-java': Award,
  leetcode: LeetCodeIcon,
  codequest: Trophy,
}

export default function Achievements() {
  const shouldReduceMotion = useReducedMotion()
  const wrapRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start'],
  })

  const driftX = useTransform(scrollYProgress, [0, 1], ['8%', '-14%'])

  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-28 bg-[#F6F5F1] text-[#0E0E0E] border-t border-[#E3E1DB] overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#C7C4BC 1.2px, transparent 1.2px)',
          backgroundSize: '20px 20px',
          maskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 90%)',
        }}
      />

      <div className="relative z-10 max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeading
          mutedTitle="Verified credentials"
          title="Certifications & milestones."
          subtitle="Coursework honors and competitive problem-solving records."
          align="center"
        />

        <div ref={wrapRef} className="relative py-6 sm:py-10 overflow-hidden">
          <motion.p
            aria-hidden="true"
            style={shouldReduceMotion ? undefined : { x: driftX }}
            className="whitespace-nowrap font-display font-extrabold text-[3.5rem] sm:text-[6.5rem] tracking-[-0.05em] text-[#0E0E0E]/[0.045] select-none pointer-events-none mb-[-2rem] sm:mb-[-3.2rem]"
          >
            VERIFIED CREDENTIALS · ELITE SILVER · 150+ DSA · CODEQUEST ·
          </motion.p>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pt-4 items-stretch">
            {portfolioData.achievements.map((item, idx) => {
              const Icon = iconMap[item.id] || Award
              return (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="h-full flex flex-col items-center justify-between text-center group"
                >
                  <div className="flex flex-col items-center">
                    {/* 3D Minted Circular Medallion (flips on scroll entry + spins 360° on hover) */}
                    <div style={{ perspective: '900px' }}>
                      <motion.div
                        initial={shouldReduceMotion ? false : { rotateY: -90, scale: 0.9 }}
                        whileInView={{ rotateY: 0, scale: 1 }}
                        whileHover={
                          shouldReduceMotion ? undefined : { rotateY: 360, scale: 1.08 }
                        }
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.72,
                          delay: idx * 0.1,
                          ease: 'easeInOut',
                        }}
                        className="w-24 h-24 rounded-full bg-[#0E0E0E] text-white border-4 border-white ring-1 ring-[#0E0E0E]/15 shadow-[0_20px_40px_-14px_rgba(0,0,0,0.4)] grid place-items-center mb-5 cursor-pointer group-hover:bg-[#1C1C20] transition-colors"
                      >
                        <Icon className="w-8 h-8" aria-hidden="true" />
                      </motion.div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-1.5 mb-2.5">
                      {item.badges?.map((badge) => (
                        <span
                          key={badge}
                          className="px-2.5 py-0.5 rounded-full font-mono text-[11px] bg-white border border-[#DEDCD5] text-[#0E0E0E]"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#0E0E0E]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#6B6B6B]">
                      {item.meta}
                    </p>
                    <p className="mt-3 text-sm text-[#4B5563] leading-relaxed max-w-xs">
                      {item.description}
                    </p>
                  </div>

                  {item.actionUrl && (
                    <a
                      href={item.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0E0E0E] hover:text-[#6B6B6B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E0E0E] rounded"
                    >
                      <span>{item.actionLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
