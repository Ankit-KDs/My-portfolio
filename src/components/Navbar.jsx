import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import MagneticButton from './MagneticButton'

export default function Navbar() {
  const shouldReduceMotion = useReducedMotion()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  const navItems = [
    { label: 'Home', href: '#hero' },
    ...portfolioData.navLinks,
  ]

  useEffect(() => {
    const sectionIds = navItems.map((link) => link.href.slice(1))

    const updateNavState = () => {
      const scrollBottom = window.innerHeight + window.scrollY
      const docHeight = document.documentElement.scrollHeight
      if (scrollBottom >= docHeight - 40) {
        setActiveSection('contact')
        return
      }

      const offset = 180
      let current = 'hero'
      const ordered = sectionIds
        .map((id) => {
          const el = document.getElementById(id)
          return el ? { id, top: el.getBoundingClientRect().top } : null
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top)

      for (const item of ordered) {
        if (item.top <= offset) {
          current = item.id
        }
      }
      setActiveSection(current)
    }

    updateNavState()
    window.addEventListener('scroll', updateNavState, { passive: true })
    window.addEventListener('resize', updateNavState, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateNavState)
      window.removeEventListener('resize', updateNavState)
    }
  }, [])

  return (
    <header className="sticky top-0 z-40 w-full pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="max-w-[1640px] w-full mx-auto px-5 sm:px-8 lg:px-12 h-[74px] flex items-center justify-between gap-4 relative"
      >
        {/* Left Brand Pill */}
        <motion.a
          href="#hero"
          aria-label="Ankit Kumar home"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto inline-flex items-center gap-2.5 p-1 pr-3.5 rounded-full bg-white/85 backdrop-blur-md shadow-[0_0_0_1px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E0E0E]"
        >
          <span className="w-7 h-7 rounded-full bg-[#0E0E0E] text-white font-display font-semibold text-xs grid place-items-center">
            AK
          </span>
          <span className="font-display font-medium text-sm tracking-tight text-[#0E0E0E]">
            {portfolioData.brand}
          </span>
        </motion.a>

        {/* Center Floating White Capsule Pill (Desktop) with Smooth Sliding Dark Pill */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -52 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.95, delay: 2.18, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto hidden md:flex items-center gap-1 p-1 rounded-full bg-white/82 backdrop-blur-md shadow-[0_0_0_1px_rgba(0,0,0,0.06)]"
        >
          {navItems.map((link) => {
            const id = link.href.slice(1)
            const isActive = activeSection === id
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative isolate px-3.5 py-1.5 rounded-full text-xs lg:text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] ${
                  isActive ? 'text-white' : 'text-[#555555] hover:text-[#0E0E0E]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full bg-[#0E0E0E] shadow-xs"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            )
          })}
        </motion.div>

        {/* Right Resume CTA Pill + Mobile Toggle */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 2.52, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto flex items-center gap-2"
        >
          <MagneticButton>
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs lg:text-[13px] font-medium text-white bg-[#0E0E0E] hover:bg-[#262626] shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
            >
              <span
                className="w-[7px] h-[7px] rounded-full bg-[#3DDC84] shadow-[0_0_0_3px_rgba(61,220,132,0.25)]"
                aria-hidden="true"
              />
              <span>Resume</span>
            </a>
          </MagneticButton>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full bg-white/85 backdrop-blur-md text-[#0E0E0E] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </motion.div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto md:hidden mx-4 mt-1 rounded-2xl bg-white/96 backdrop-blur-xl border border-[#E3E1DB] shadow-xl p-3 flex flex-col gap-1"
          >
            {navItems.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white bg-[#0E0E0E]'
                      : 'text-[#555555] hover:text-[#0E0E0E] hover:bg-[#F6F5F1]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
