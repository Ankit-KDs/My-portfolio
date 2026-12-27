import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Cpu, Database, Globe, Terminal } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const LEFT_Y = [40, 128, 216, 304, 392]

export default function About() {
  const shouldReduceMotion = useReducedMotion()
  const { about, hero, projects } = portfolioData

  const nodes = [
    {
      id: 'profile',
      label: 'PROFILE SPEC',
      badge: 'CORE IDENTITY',
      title: hero.name,
      sub: hero.roles[0],
      icon: Terminal,
      accentBg: 'bg-[#0E0E0E]',
      ghostBg: 'bg-[#0E0E0E]',
      cards: [
        { k: 'ROLE', v: hero.roles[0] },
        { k: 'LOCATION', v: hero.location },
        { k: 'CORE STACK', v: 'Java · Spring Boot · Spring Security · JWT · Hibernate (JPA) · MySQL' },
        { k: 'ABOUT', v: about.paragraphs[0] },
        { k: 'TARGET', v: about.paragraphs[1] },
      ],
    },
    {
      id: 'pricematrix',
      label: 'PRICEMATRIX',
      badge: 'LIVE ON RENDER + TIDB',
      title: 'PriceMatrix Engine',
      sub: 'B2B Pricing & Quotation',
      icon: Cpu,
      accentBg: 'bg-[#1E293B]',
      ghostBg: 'bg-[#1E293B]',
      cards: [
        { k: 'ARCHITECTURE', v: 'Stacked Rule Engine (Bulk, Tier & Promo) with 15% Margin Cap' },
        { k: 'PRECISION', v: 'Deterministic BigDecimal (HALF_UP) Quotation Calculations' },
        { k: 'CONCURRENCY', v: 'SELECT ... FOR UPDATE Row Locking · 0 Oversells in 50-Request Test' },
        { k: 'THROUGHPUT', v: 'k6 Verified: p95 432.68ms → 74.56ms · 162.37 req/s @ 0% Errors' },
        { k: 'DELIVERY', v: 'Flyway · GitHub Actions CI · Swagger · Docker on Render + TiDB' },
      ],
    },
    {
      id: 'red404',
      label: 'RED404',
      badge: 'LIVE ON RENDER & RAILWAY',
      title: 'RED404 Cloud',
      sub: 'Emergency Donor Matching',
      icon: Database,
      accentBg: 'bg-[#991B1B]',
      ghostBg: 'bg-[#991B1B]',
      cards: [
        { k: 'DOMAIN', v: 'Real-Time Blood Donor & Hospital Geolocation Matching' },
        { k: 'SECURITY', v: 'Spring Boot · Spring Security · Stateless JWT Authentication' },
        { k: 'DATA LAYER', v: 'Hibernate (JPA) · MySQL Relational Schema' },
        { k: 'MESSAGING', v: 'Automated Multi-Channel Alerts via FCM & Brevo' },
        { k: 'PIPELINE', v: projects[1]?.flow?.join(' → ') || 'Request → Nearby donors → Alerts' },
      ],
    },
    {
      id: 'smart-city',
      label: 'SMART-CITY PORTAL',
      badge: 'OPEN SOURCE ON GITHUB',
      title: 'Smart-City Portal',
      sub: 'Civic Grievance System',
      icon: Globe,
      accentBg: 'bg-[#1E3A8A]',
      ghostBg: 'bg-[#1E3A8A]',
      cards: [
        { k: 'PURPOSE', v: 'Citizen Civic Grievance Submission & Municipal Resolution Tracking' },
        { k: 'BACKEND', v: 'Java Servlets · JSP · JDBC Controller & Persistence Layer' },
        { k: 'DATABASE', v: 'Structured MySQL Schema for Ticket Lifecycle State' },
        { k: 'FRONTEND', v: 'HTML5 · CSS3 Responsive Civic Interface' },
        { k: 'PIPELINE', v: projects[2]?.flow?.join(' → ') || 'Submit complaint → Track → Manage' },
      ],
    },
  ]

  const [activeIdx, setActiveIdx] = useState(0)
  const current = nodes[activeIdx]
  const NodeIcon = current.icon
  const progressPct = ((activeIdx + 1) / nodes.length) * 100

  const handleNext = () => setActiveIdx((i) => (i + 1) % nodes.length)
  const handlePrev = () => setActiveIdx((i) => (i - 1 + nodes.length) % nodes.length)

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F6F5F1] text-[#0E0E0E] border-t border-[#E3E1DB] overflow-x-clip"
    >
      <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeading
          mutedTitle="Architecture & experience"
          title="Where I build, and how it connects."
          align="center"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center">
          <div className="lg:col-span-5 space-y-3 relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-3"
              >
                {current.cards.map((item) => (
                  <div
                    key={item.k}
                    className="rounded-2xl bg-white border border-[#E3E1DB] px-5 py-3.5 shadow-[0_12px_30px_-20px_rgba(0,0,0,0.2)]"
                  >
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#9A9A9A]">
                      {item.k}
                    </p>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#0E0E0E] font-medium">
                      {item.v}
                    </p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-3 relative flex items-center justify-center py-6 lg:py-0 lg:h-[430px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 320 432"
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
            >
              {LEFT_Y.map((y) => (
                <path
                  key={y}
                  d={`M 0 ${y} C 85 ${y}, 95 216, 160 216`}
                  fill="none"
                  stroke="#0E0E0E"
                  strokeWidth="1.35"
                  strokeOpacity="0.65"
                />
              ))}
              <line
                x1="160"
                y1="216"
                x2="320"
                y2="216"
                stroke="#0E0E0E"
                strokeWidth="1.35"
                strokeOpacity="0.7"
              />
              <circle cx="316" cy="216" r="3.5" fill="#0E0E0E" />
            </svg>

            <div className="relative z-10 flex items-center justify-center">
              <motion.div
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 40, repeat: Infinity, ease: 'linear' }
                }
                className="w-40 h-40 sm:w-44 sm:h-44 rounded-full border-2 border-dotted border-[#9A9A9A]/70 flex items-center justify-center"
              >
                <div className="w-32 h-32 rounded-full border border-dotted border-[#0E0E0E]/30" />
              </motion.div>

              <div className="absolute w-24 h-24 rounded-full bg-white border border-[#E3E1DB] shadow-[0_14px_34px_rgba(0,0,0,0.12)] overflow-hidden">
                <img
                  src={hero.profileImage}
                  alt={hero.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 relative z-10 px-2 sm:px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
                {/* Stacked Deck Ghost Layers Behind Active Card (Kabir Sen .xr .gh.g1 / g2) */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:block absolute inset-0 rounded-3xl ${current.ghostBg} opacity-25 translate-x-5 -translate-y-4 rotate-[5deg] scale-[0.94] transition-colors duration-500`}
                />
                <div
                  aria-hidden="true"
                  className={`hidden sm:block absolute inset-0 rounded-3xl ${current.ghostBg} opacity-12 translate-x-9 -translate-y-7 rotate-[9deg] scale-[0.88] transition-colors duration-500`}
                />

                <div className="relative z-10 rounded-3xl bg-white border border-[#E3E1DB] p-7 sm:p-8 shadow-[0_24px_55px_-28px_rgba(0,0,0,0.22)] text-center flex flex-col items-center justify-center min-h-[290px]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9A9A]">
                    0{activeIdx + 1} / 0{nodes.length} · {current.label}
                  </p>

                  <div
                    className={`mt-6 w-20 h-20 rounded-2xl ${current.accentBg} text-white flex items-center justify-center shadow-lg transition-colors`}
                  >
                    <NodeIcon className="w-9 h-9" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display font-bold text-2xl text-[#0E0E0E]">
                    {current.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B]">
                    {current.badge}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous architecture node"
              className="w-10 h-10 rounded-full bg-white border border-[#E3E1DB] text-[#0E0E0E] hover:border-[#0E0E0E] grid place-items-center shadow-xs transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {nodes.map((node, idx) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Inspect ${node.title}`}
                  className={`px-3 py-1.5 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-[#0E0E0E] text-white'
                      : 'bg-white text-[#6B6B6B] border border-[#E3E1DB] hover:text-[#0E0E0E]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next architecture node"
              className="w-10 h-10 rounded-full bg-white border border-[#E3E1DB] text-[#0E0E0E] hover:border-[#0E0E0E] grid place-items-center shadow-xs transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="w-full max-w-4xl h-[2px] bg-[#E3E1DB] rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-[#0E0E0E]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
