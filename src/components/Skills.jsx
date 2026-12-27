import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'
import GlowCard from './GlowCard'
import SectionHeading from './SectionHeading'

function RadialToolkitDial({ totalTools, activeLabel, isFiltered, shouldReduceMotion }) {
  const spokes = 16
  return (
    <div className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto flex items-center justify-center select-none">
      <svg aria-hidden="true" viewBox="0 0 280 280" className="w-full h-full">
        {Array.from({ length: 60 }, (_, idx) => {
          const angle = (idx * 6 * Math.PI) / 180
          const r1 = 104
          const r2 = idx % 5 === 0 ? 112 : 108
          const x1 = 140 + r1 * Math.cos(angle)
          const y1 = 140 + r1 * Math.sin(angle)
          const x2 = 140 + r2 * Math.cos(angle)
          const y2 = 140 + r2 * Math.sin(angle)
          return (
            <line
              key={`tick-${idx}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isFiltered ? '#2F55FF' : '#D4D4D8'}
              strokeOpacity={isFiltered ? '0.45' : '1'}
              strokeWidth={idx % 5 === 0 ? '1.3' : '0.8'}
            />
          )
        })}

        <motion.g
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: isFiltered ? 28 : 60, repeat: Infinity, ease: 'linear' }
          }
          style={{ transformOrigin: '140px 140px' }}
        >
          {Array.from({ length: spokes }, (_, idx) => {
            const angle = ((idx * 360) / spokes * Math.PI) / 180
            const rInner = 82
            const rOuter = idx % 2 === 0 ? 126 : 120
            const x1 = 140 + rInner * Math.cos(angle)
            const y1 = 140 + rInner * Math.sin(angle)
            const x2 = 140 + rOuter * Math.cos(angle)
            const y2 = 140 + rOuter * Math.sin(angle)
            const accent = isFiltered && idx % 2 === 0
            return (
              <g key={`spoke-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={accent ? '#2F55FF' : '#0E0E0E'}
                  strokeOpacity={accent ? '0.65' : '0.28'}
                  strokeWidth="1.2"
                />
                <circle cx={x2} cy={y2} r="4.5" fill={accent ? '#2F55FF' : '#0E0E0E'} />
              </g>
            )
          })}
        </motion.g>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <span className="font-display font-semibold text-2xl sm:text-[1.7rem] tracking-tight leading-tight text-[#0E0E0E]">
          {totalTools} tools.
        </span>
        <span className="mt-0.5 text-xs sm:text-sm font-medium text-[#6B6B6B]">
          {activeLabel}
        </span>
      </div>
    </div>
  )
}

export default function Skills() {
  const shouldReduceMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState('all')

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

  const totalVisibleTools = visibleGroups.reduce(
    (sum, group) => sum + group.items.length,
    0
  )

  const leftGroups = visibleGroups.slice(0, Math.ceil(visibleGroups.length / 2))
  const rightGroups = visibleGroups.slice(Math.ceil(visibleGroups.length / 2))

  const renderGroupCard = (group, index) => {
    const groupNumber =
      portfolioData.skills.findIndex((g) => g.id === group.id) + 1
    return (
      <GlowCard
        key={group.id}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.35, delay: index * 0.04 }}
        hoverLift={-2}
        className="rounded-2xl p-5"
      >
        <div className="flex items-center justify-between gap-2 mb-3.5 pb-2.5 border-b border-[#EFEFEF]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-[11px] font-medium text-[#9A9A9A] shrink-0">
              0{groupNumber}
            </span>
            <h3 className="font-display font-semibold text-base text-[#0E0E0E] truncate">
              {group.category}
            </h3>
          </div>

          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F6F5F1] border border-[#E3E1DB] text-[11px] font-mono font-semibold text-[#0E0E0E] shrink-0">
            {group.items.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {group.items.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-full text-xs font-mono text-[#0E0E0E] bg-[#F6F5F1] border border-[#E3E1DB] hover:border-[#0E0E0E] transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </GlowCard>
    )
  }

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-[#FFFFFF] text-[#0E0E0E] border-t border-[#E3E1DB]"
    >
      <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeading
          mutedTitle="My toolkit —"
          title="the stack I build and ship with."
          align="center"
        />

        <div className="flex justify-center mb-10 sm:mb-12">
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-full bg-[#F6F5F1] border border-[#E3E1DB]"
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
                  className={`relative isolate px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                    isActive ? 'text-white' : 'text-[#6B6B6B] hover:text-[#0E0E0E]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'activeSkillTab'}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-[#0E0E0E]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {activeTab === 'all' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-4">
              {leftGroups.map((group, idx) => renderGroupCard(group, idx))}
            </div>

            <div className="lg:col-span-4 py-4">
              <RadialToolkitDial
                totalTools={totalVisibleTools}
                activeLabel="Production stack."
                isFiltered={false}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>

            <div className="lg:col-span-4 space-y-4">
              {rightGroups.map((group, idx) => renderGroupCard(group, idx + leftGroups.length))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <RadialToolkitDial
                totalTools={totalVisibleTools}
                activeLabel={visibleGroups[0]?.category || 'Category'}
                isFiltered={true}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>
            <div className="md:col-span-7">
              {visibleGroups.map((group, idx) => renderGroupCard(group, idx))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
