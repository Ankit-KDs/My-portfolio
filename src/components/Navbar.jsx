import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileDown, Menu, X } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { MonogramLogo } from './Icons'
import MagneticButton from './MagneticButton'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((link) => link.href.slice(1))

    const updateNavState = () => {
      setScrolled(window.scrollY > 24)

      const scrollBottom = window.innerHeight + window.scrollY
      const docHeight = document.documentElement.scrollHeight
      if (scrollBottom >= docHeight - 40) {
        setActiveSection('contact')
        return
      }

      const offset = 140
      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= offset) {
          current = id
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
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#1E3A8A]/12 shadow-sm shadow-[#111827]/5'
          : 'bg-[#FAF8F5]/80 backdrop-blur-sm border-b border-[#1E3A8A]/8'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#hero"
          aria-label="Ankit Kumar home"
          className="inline-flex items-center gap-2.5 font-display font-bold text-lg tracking-tight text-[#111827] hover:text-[#1E3A8A] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          <MonogramLogo className="w-8 h-8 text-[#1E3A8A]" />
          <span>{portfolioData.brand}</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-7">
          {portfolioData.navLinks.map((link) => {
            const id = link.href.slice(1)
            const isActive = activeSection === id
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'text-[#1E3A8A] font-semibold'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
                  />
                )}
              </a>
            )
          })}

          <MagneticButton>
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] hover:brightness-110 shadow-md shadow-[#1E3A8A]/20 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </MagneticButton>
        </div>

        {/* Mobile actions */}
        <div className="flex md:hidden items-center gap-2.5">
          <a
            href={portfolioData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] shadow-sm cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center p-2 rounded-lg text-[#4B5563] hover:text-[#111827] hover:bg-[#1E3A8A]/5 border border-[#1E3A8A]/15 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-[#1E3A8A]/12 bg-[#FAF8F5]/95 backdrop-blur-lg"
          >
            <div className="px-4 py-4 flex flex-col gap-1.5">
              {portfolioData.navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1)
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#1E3A8A] bg-[#1E3A8A]/10 border border-[#1E3A8A]/25 font-semibold'
                        : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#1E3A8A]/5'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <a
                href={portfolioData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
