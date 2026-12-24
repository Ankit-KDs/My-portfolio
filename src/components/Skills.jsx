import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'
import GlowCard from './GlowCard'
import SectionHeading from './SectionHeading'

function MarqueeRow({ items, direction = 'left', duration = 28, shouldReduceMotion }) {
  if (shouldReduceMotion) {
    return (
      <div className="flex flex-wrap gap-2 justify-center">
        {items.map((item) => (
          <span
            key={item}
            className="px-3.5 py-1.5 rounded-lg text-xs font-mono text-[#1F2937] bg-white border border-[#1E3A8A]/15"
          >
            {item}
          </span>
        ))}
      </div>
    )
  }

  const animateX = direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%']

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        animate={{ x: animateX }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
        className="flex w-max gap-3 will-change-transform"
      >
        {[...items, ...items].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono text-[#1F2937] bg-white/95 border border-[#1E3A8A]/15 shadow-xs whitespace-nowrap"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                direction === 'left' ? 'bg-[#1E3A8A]' : 'bg-[#EA580C]'
              }`}
              aria-hidden="true"
            />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Skills() {
  const shouldReduceMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState('all')

  const allSkills = portfolioData.skills.flatMap((group) => group.items)
  const mid = Math.ceil(allSkills.length / 2)
  const rowOne = allSkills.slice(0, mid)
  const rowTwo = allSkills.slice(mid)

  const tabs = [
    { id: 'all', label: 'All' },
    ...portfolioData.skills.map((group) => ({
      id: group.id,
      label: group.category,
    })),
  ]

  const visibleGroups =
    activeTab === 'all'
      ? portfolioData.skills
      : portfolioData.skills.filter((group) => group.id === activeTab)

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Tech Stack" title="Technical Skills" />

        {/* Two opposite-direction marquee rows */}
        <div aria-label="Technology marquee" className="mb-9 space-y-3">
          <MarqueeRow
            items={rowOne}
            direction="left"
            duration={30}
            shouldReduceMotion={shouldReduceMotion}
          />
          <MarqueeRow
            items={rowTwo}
            direction="right"
            duration={34}
            shouldReduceMotion={shouldReduceMotion}
          />
        </div>

        {/* Interactive category filter tabs with visible sliding pill */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-8 inline-flex flex-wrap gap-2 p-1.5 rounded-xl bg-white border border-[#1E3A8A]/12 shadow-sm"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative isolate px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'text-white'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : 'activeSkillTab'}
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-lg bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] shadow-md shadow-[#1E3A8A]/20"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Bento card grid: 3 top (col-span-2) + 2 bottom (col-span-3) on desktop */}
        <div
          className={`grid gap-5 ${
            activeTab === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
              : 'grid-cols-1 max-w-2xl'
          }`}
        >
          {visibleGroups.map((group, index) => (
            <GlowCard
              key={group.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
              hoverLift={-3}
              className={`rounded-2xl p-6 transition-colors duration-300 hover:border-[#1E3A8A]/35 ${
                activeTab === 'all'
                  ? index < 3
                    ? 'lg:col-span-2'
                    : 'lg:col-span-3'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display font-semibold text-base sm:text-lg text-[#111827]">
                  {group.category}
                </h3>
                <span className="text-xs font-mono text-[#EA580C] font-semibold">
                  {group.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md text-xs font-mono text-[#1F2937] bg-[#FAF8F5] border border-[#1E3A8A]/12 hover:border-[#EA580C]/45 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  )
}
