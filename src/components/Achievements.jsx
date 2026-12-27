import { useReducedMotion } from 'framer-motion'
import { Award, ExternalLink, Trophy } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import GlowCard from './GlowCard'
import { LeetCodeIcon } from './Icons'
import SectionHeading from './SectionHeading'

const iconMap = {
  'nptel-java': Award,
  leetcode: LeetCodeIcon,
  codequest: Trophy,
}

const badgeStyleMap = {
  Elite: 'bg-[#0E0E0E] text-white border-[#0E0E0E]',
  Silver: 'bg-[#F6F5F1] text-[#0E0E0E] border-[#D4D4D8]',
  '150+ Solved': 'bg-[#0E0E0E] text-white border-[#0E0E0E]',
  DSA: 'bg-[#F6F5F1] text-[#0E0E0E] border-[#D4D4D8]',
  Participation: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
}

export default function Achievements() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-28 bg-[#F6F5F1] text-[#0E0E0E] border-t border-[#E3E1DB] overflow-hidden"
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {portfolioData.achievements.map((item, index) => {
            const Icon = iconMap[item.id] || Award
            return (
              <GlowCard
                key={item.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                hoverLift={-3}
                className="h-full rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_24px_55px_-22px_rgba(0,0,0,0.22)]"
              >
                <div className="h-full flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-[#0E0E0E] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.badges?.map((badge) => (
                          <span
                            key={badge}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${
                              badgeStyleMap[badge] ||
                              'bg-[#F6F5F1] text-[#0E0E0E] border-[#E3E1DB]'
                            }`}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="font-display font-semibold text-lg text-[#0E0E0E]">
                      {item.title}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-[#6B6B6B]">
                      {item.meta}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                      {item.description}
                    </p>
                  </div>

                  {(item.actionUrl || item.certificateUrl) && (
                    <div className="pt-3 border-t border-[#EFEFEF]">
                      <a
                        href={item.actionUrl || item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0E0E0E] hover:text-[#2F55FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] rounded"
                      >
                        <span>{item.actionLabel || 'View Certificate'}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </GlowCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
