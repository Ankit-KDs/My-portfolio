import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import { getShortSkillLabel, SkillLogo } from './SkillIcons'

// Precomputed collision-free organic staggered positions around the central dial
// Left field: x in [5%, 24%], y in [8%, 88%]
const LEFT_SLOTS = [
  { x: 6, y: 9, sz: 44 },
  { x: 16, y: 7, sz: 40 },
  { x: 24, y: 12, sz: 42 },
  { x: 4, y: 25, sz: 42 },
  { x: 14, y: 22, sz: 46 },
  { x: 23, y: 28, sz: 40 },
  { x: 6, y: 41, sz: 40 },
  { x: 16, y: 39, sz: 44 },
  { x: 24, y: 45, sz: 42 },
  { x: 4, y: 56, sz: 44 },
  { x: 14, y: 55, sz: 40 },
  { x: 23, y: 61, sz: 46 },
  { x: 6, y: 72, sz: 42 },
  { x: 16, y: 71, sz: 40 },
  { x: 24, y: 77, sz: 42 },
  { x: 5, y: 87, sz: 40 },
  { x: 15, y: 86, sz: 44 },
  { x: 24, y: 89, sz: 38 },
]

// Right field: x in [76%, 95%], y in [8%, 89%]
const RIGHT_SLOTS = [
  { x: 76, y: 10, sz: 42 },
  { x: 85, y: 7, sz: 40 },
  { x: 94, y: 11, sz: 44 },
  { x: 77, y: 26, sz: 46 },
  { x: 86, y: 23, sz: 40 },
  { x: 95, y: 28, sz: 42 },
  { x: 76, y: 42, sz: 40 },
  { x: 85, y: 39, sz: 44 },
  { x: 94, y: 45, sz: 40 },
  { x: 77, y: 58, sz: 42 },
  { x: 86, y: 56, sz: 46 },
  { x: 95, y: 62, sz: 40 },
  { x: 76, y: 74, sz: 44 },
  { x: 85, y: 72, sz: 40 },
  { x: 94, y: 78, sz: 42 },
  { x: 78, y: 87, sz: 40 },
  { x: 89, y: 88, sz: 44 },
]

function RadialToolkitDial({
  totalTools,
  activeLabel,
  inspectedSkill,
  isFiltered,
  shouldReduceMotion,
}) {
  const spokes = 20
  const cx = 120
  const cy = 120

  return (
    <div className="relative w-[390px] lg:w-[440px] xl:w-[490px] aspect-square mx-auto flex items-center justify-center select-none pointer-events-none">
      {/* Static outer tick bezel strictly centered at (120, 120) */}
      <svg aria-hidden="true" viewBox="0 0 240 240" className="absolute inset-0 w-full h-full">
        {Array.from({ length: 96 }, (_, idx) => {
          const angle = (idx / 96) * Math.PI * 2
          const r1 = 80
          const r2 = idx % 4 === 0 ? 84.5 : 82.4
          return (
            <line
              key={`tick-${idx}`}
              x1={cx + Math.sin(angle) * r1}
              y1={cy - Math.cos(angle) * r1}
              x2={cx + Math.sin(angle) * r2}
              y2={cy - Math.cos(angle) * r2}
              stroke={isFiltered ? '#2F55FF' : '#C7C5BF'}
              strokeOpacity={isFiltered ? '0.45' : '0.95'}
              strokeWidth={idx % 4 === 0 ? '0.8' : '0.42'}
            />
          )
        })}
      </svg>

      {/* Moving spoke + dot ring wrapped in HTML motion.div so CSS rotate(center center) never drifts */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: isFiltered ? 34 : 72, repeat: Infinity, ease: 'linear' }
        }
        className="absolute inset-0 w-full h-full"
      >
        <svg aria-hidden="true" viewBox="0 0 240 240" className="w-full h-full">
          <defs>
            <radialGradient id="spokeFade" cx={cx} cy={cy} r="78" gradientUnits="userSpaceOnUse">
              <stop offset="48%" stopColor="#0E0E0E" stopOpacity="0" />
              <stop offset="100%" stopColor="#0E0E0E" stopOpacity="0.16" />
            </radialGradient>
          </defs>

          {Array.from({ length: spokes }, (_, idx) => {
            const angle = (idx / spokes) * Math.PI * 2
            const rPin = idx % 2 === 0 ? 99 : 94
            const accent = isFiltered && idx % 2 === 0
            return (
              <g key={`spoke-${idx}`}>
                <line
                  x1={cx + Math.sin(angle) * 44}
                  y1={cy - Math.cos(angle) * 44}
                  x2={cx + Math.sin(angle) * 76}
                  y2={cy - Math.cos(angle) * 76}
                  stroke="url(#spokeFade)"
                  strokeWidth="0.65"
                />
                <line
                  x1={cx + Math.sin(angle) * 87}
                  y1={cy - Math.cos(angle) * 87}
                  x2={cx + Math.sin(angle) * (rPin - 2)}
                  y2={cy - Math.cos(angle) * (rPin - 2)}
                  stroke={accent ? '#2F55FF' : '#111111'}
                  strokeOpacity={accent ? '0.75' : '0.84'}
                  strokeWidth="0.95"
                />
                <circle
                  cx={cx + Math.sin(angle) * rPin}
                  cy={cy - Math.cos(angle) * rPin}
                  r="3"
                  fill={accent ? '#2F55FF' : '#111111'}
                />
              </g>
            )
          })}

          {Array.from({ length: spokes }, (_, idx) => {
            const midAngle = ((idx + 0.5) / spokes) * Math.PI * 2
            return (
              <circle
                key={`mid-dot-${idx}`}
                cx={cx + Math.sin(midAngle) * 105}
                cy={cy - Math.cos(midAngle) * 105}
                r="1.2"
                fill="#C4C2BC"
              />
            )
          })}
        </svg>
      </motion.div>

      {/* Center Readout Strictly Aligned at (50%, 50%) */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-14">
        {inspectedSkill ? (
          <motion.div
            key={inspectedSkill.name}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col items-center"
          >
            <SkillLogo name={inspectedSkill.name} className="w-11 h-11 mb-2.5" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2F55FF] font-semibold">
              {inspectedSkill.category}
            </span>
            <h3 className="mt-1 font-display font-semibold text-xl xl:text-2xl tracking-tight text-[#0E0E0E] leading-tight">
              {inspectedSkill.name}
            </h3>
          </motion.div>
        ) : (
          <div>
            <div className="font-display font-semibold text-3xl xl:text-[2.35rem] tracking-tight leading-none text-[#0E0E0E]">
              {totalTools} tools.
            </div>
            <p className="mt-1.5 text-xs xl:text-sm font-medium text-[#6B6B6B] max-w-[190px] mx-auto">
              {activeLabel}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function MobileConcentricOrbit({
  allSkills,
  activeTab,
  totalFilteredCount,
  selectedSkill,
  onSelectSkill,
  shouldReduceMotion,
}) {
  // 3 concentric opposite-direction circular orbits sorted so compact short names sit cleanly on inner ring
  const rings = useMemo(() => {
    const byLen = [...allSkills].sort(
      (a, b) => getShortSkillLabel(a.name).length - getShortSkillLabel(b.name).length
    )
    return [
      { id: 'inner', radius: 74, duration: 28, direction: 1, items: byLen.slice(0, 7) },
      { id: 'middle', radius: 110, duration: 38, direction: -1, items: byLen.slice(7, 19) },
      { id: 'outer', radius: 146, duration: 48, direction: 1, items: byLen.slice(19) },
    ]
  }, [allSkills])

  return (
    <div className="lg:hidden mt-2">
      <div className="relative w-[334px] h-[334px] mx-auto flex items-center justify-center select-none">
        {/* Concentric dashed orbit tracks */}
        {rings.map((ring) => (
          <div
            key={`track-${ring.id}`}
            aria-hidden="true"
            style={{ width: `${ring.radius * 2}px`, height: `${ring.radius * 2}px` }}
            className="absolute rounded-full border border-dashed border-[#DAD7D0]"
          />
        ))}

        {/* Orbiting skill logos with counter-rotation so icons & names remain upright */}
        {rings.map((ring) => (
          <motion.div
            key={ring.id}
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: ring.direction * 360 }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: ring.duration, repeat: Infinity, ease: 'linear' }
            }
            className="absolute inset-0 pointer-events-none"
          >
            {ring.items.map((skill, idx) => {
              const theta = (idx / ring.items.length) * Math.PI * 2
              const dx = Math.sin(theta) * ring.radius
              const dy = -Math.cos(theta) * ring.radius
              const isHighlighted = activeTab === 'all' || skill.categoryId === activeTab
              const isSelected = selectedSkill?.name === skill.name

              return (
                <div
                  key={skill.name}
                  style={{
                    left: `calc(50% + ${dx.toFixed(1)}px)`,
                    top: `calc(50% + ${dy.toFixed(1)}px)`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="absolute pointer-events-auto"
                >
                  <motion.button
                    type="button"
                    onClick={() => onSelectSkill(isSelected ? null : skill)}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { rotate: -ring.direction * 360 }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : { duration: ring.duration, repeat: Infinity, ease: 'linear' }
                    }
                    aria-label={`${skill.name} (${skill.category})`}
                    className={`flex flex-col items-center gap-0.5 transition-all duration-300 cursor-pointer ${
                      isHighlighted
                        ? isSelected
                          ? 'opacity-100 scale-115'
                          : 'opacity-100 scale-100'
                        : 'opacity-18 grayscale scale-90'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full bg-white/95 p-1 shadow-[0_6px_14px_-6px_rgba(0,0,0,0.25),0_0_0_1px_rgba(0,0,0,0.06)] grid place-items-center ${
                        isSelected ? 'ring-2 ring-[#2F55FF]' : ''
                      }`}
                    >
                      <SkillLogo name={skill.name} className="w-full h-full" />
                    </span>
                    <span className="text-[7.5px] leading-none font-medium text-[#3F3F46] bg-white/90 px-1 rounded whitespace-nowrap">
                      {getShortSkillLabel(skill.name)}
                    </span>
                  </motion.button>
                </div>
              )
            })}
          </motion.div>
        ))}

        {/* Center Skill Count */}
        <div className="relative z-10 text-center pointer-events-none px-4">
          <div className="font-display font-bold text-3xl tracking-tight leading-none text-[#0E0E0E]">
            {totalFilteredCount}
          </div>
          <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6B6B6B]">
            Tech Stack
          </div>
        </div>
      </div>

      {/* Interactive Mobile Legend / Selected Skill Strip */}
      <div className="mt-6 max-w-md mx-auto">
        {selectedSkill && (
          <div className="mb-4 px-4 py-2.5 rounded-full bg-[#F6F5F1] border border-[#E3E1DB] flex items-center justify-center gap-2.5 text-xs">
            <SkillLogo name={selectedSkill.name} className="w-5 h-5" />
            <span className="font-semibold text-[#0E0E0E]">{selectedSkill.name}</span>
            <span className="text-[#9A9A9A]">·</span>
            <span className="text-[#6B6B6B]">{selectedSkill.category}</span>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          {allSkills.map((skill) => {
            const isHighlighted = activeTab === 'all' || skill.categoryId === activeTab
            return (
              <button
                key={`mob-leg-${skill.name}`}
                type="button"
                onClick={() => onSelectSkill(skill)}
                className={`inline-flex flex-col items-center gap-1 p-1.5 transition-all duration-300 cursor-pointer ${
                  isHighlighted
                    ? 'opacity-100 scale-100'
                    : 'opacity-20 grayscale scale-95'
                }`}
              >
                <SkillLogo name={skill.name} className="w-7 h-7" />
                <span className="text-[10px] font-medium text-[#3F3F46] whitespace-nowrap">
                  {getShortSkillLabel(skill.name)}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const shouldReduceMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState('all')
  const [hoveredSkill, setHoveredSkill] = useState(null)

  const tabs = [
    { id: 'all', label: 'All' },
    ...portfolioData.skills.map((group) => ({
      id: group.id,
      label: group.category,
    })),
  ]

  const allSkills = useMemo(
    () =>
      portfolioData.skills.flatMap((group) =>
        group.items.map((name) => ({
          name,
          categoryId: group.id,
          category: group.category,
        }))
      ),
    []
  )

  const filteredSkills =
    activeTab === 'all'
      ? allSkills
      : allSkills.filter((skill) => skill.categoryId === activeTab)

  const activeCategoryLabel =
    activeTab === 'all'
      ? 'Production stack.'
      : tabs.find((t) => t.id === activeTab)?.label || 'Production stack.'

  const desktopPlacedSkills = useMemo(() => {
    const leftCount = LEFT_SLOTS.length
    return allSkills.map((skill, idx) => {
      const slot =
        idx < leftCount
          ? LEFT_SLOTS[idx]
          : RIGHT_SLOTS[idx - leftCount] || RIGHT_SLOTS[RIGHT_SLOTS.length - 1]
      return { ...skill, slot }
    })
  }, [allSkills])

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-[#FFFFFF] text-[#0E0E0E] border-t border-[#E3E1DB] overflow-x-clip"
    >
      <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeading
          mutedTitle="My toolkit —"
          title="the stack I build and ship with."
          align="center"
        />

        {/* Category Filter Navbar (highlights matching icons & dims others) */}
        <div className="flex justify-center mb-10 lg:mb-6">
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
                  onClick={() => {
                    setActiveTab(tab.id)
                    setHoveredSkill(null)
                  }}
                  className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-white'
                      : 'text-[#6B6B6B] hover:text-[#0E0E0E]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'skillsFilterPill'}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0E0E0E]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Desktop Kabir-Style Floating Logos Stage Left & Right of Huge Centered Dial */}
        <div className="hidden lg:block relative w-full h-[610px] xl:h-[650px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <RadialToolkitDial
              totalTools={filteredSkills.length}
              activeLabel={activeCategoryLabel}
              inspectedSkill={hoveredSkill}
              isFiltered={activeTab !== 'all'}
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>

          {desktopPlacedSkills.map((skill) => {
            const isCategoryMatch =
              activeTab === 'all' || skill.categoryId === activeTab
            const isHoverMatch = hoveredSkill ? hoveredSkill.name === skill.name : true
            const isHighlighted = hoveredSkill
              ? isHoverMatch
              : isCategoryMatch

            return (
              <button
                key={skill.name}
                type="button"
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                onFocus={() => setHoveredSkill(skill)}
                onBlur={() => setHoveredSkill(null)}
                onClick={() =>
                  setHoveredSkill((prev) =>
                    prev?.name === skill.name ? null : skill
                  )
                }
                style={{
                  left: `${skill.slot.x}%`,
                  top: `${skill.slot.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                aria-label={`${skill.name} (${skill.category})`}
                className={`group absolute flex flex-col items-center gap-1.5 cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F55FF] rounded-lg px-1 py-0.5 ${
                  isHighlighted
                    ? 'opacity-100 scale-100 z-20'
                    : 'opacity-20 grayscale scale-95 z-10'
                }`}
              >
                <div
                  style={{
                    width: `${skill.slot.sz}px`,
                    height: `${skill.slot.sz}px`,
                  }}
                  className="transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6"
                >
                  <SkillLogo name={skill.name} className="w-full h-full" />
                </div>
                <span
                  className={`text-[11px] tracking-tight whitespace-nowrap transition-colors ${
                    hoveredSkill?.name === skill.name || (activeTab !== 'all' && isCategoryMatch)
                      ? 'font-semibold text-[#0E0E0E]'
                      : 'font-medium text-[#52525B]'
                  }`}
                >
                  {getShortSkillLabel(skill.name)}
                </span>
              </button>
            )
          })}
        </div>

        {/* Mobile Concentric Multi-Ring Opposite-Direction Orbit Stage */}
        <MobileConcentricOrbit
          allSkills={allSkills}
          activeTab={activeTab}
          totalFilteredCount={filteredSkills.length}
          selectedSkill={hoveredSkill}
          onSelectSkill={setHoveredSkill}
          shouldReduceMotion={shouldReduceMotion}
        />
      </div>
    </section>
  )
}
