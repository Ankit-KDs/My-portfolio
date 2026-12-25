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
  Elite: 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]/25',
  Silver: 'bg-[#475569]/10 text-[#334155] border-[#475569]/25',
  '150+ Solved': 'bg-[#EA580C]/10 text-[#C2410C] border-[#EA580C]/25',
  DSA: 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]/25',
  Participation: 'bg-[#059669]/10 text-[#047857] border-[#059669]/25',
}

export default function Achievements() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="achievements" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certificates"
          title="Achievements & Certifications"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {portfolioData.achievements.map((item, index) => {
            const Icon = iconMap[item.id] || Award
            return (
              <GlowCard
                key={item.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                hoverLift={-3}
                className="h-full rounded-2xl p-6 transition-colors duration-300 hover:border-[#1E3A8A]/35"
              >
                <div className="h-full flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E3A8A]/12 to-[#EA580C]/12 border border-[#1E3A8A]/20 flex items-center justify-center text-[#1E3A8A] shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.badges?.map((badge) => (
                          <span
                            key={badge}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${
                              badgeStyleMap[badge] ||
                              'bg-[#FAF8F5] text-[#374151] border-[#1E3A8A]/15'
                            }`}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="font-display font-semibold text-lg text-[#111827]">
                      {item.title}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-[#6B7280]">
                      {item.meta}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                      {item.description}
                    </p>
                  </div>

                  {(item.actionUrl || item.certificateUrl) && (
                    <div className="pt-3 border-t border-[#1E3A8A]/10">
                      <a
                        href={item.actionUrl || item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1E3A8A] hover:text-[#EA580C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] rounded"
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
