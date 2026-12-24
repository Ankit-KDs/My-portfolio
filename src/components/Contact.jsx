import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, Send } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import GlowCard from './GlowCard'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons'
import MagneticButton from './MagneticButton'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const { contact, socialLinks } = portfolioData
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), 2600)
    return () => clearTimeout(timer)
  }, [copied])

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(contact.email)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = contact.email
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'absolute'
        textarea.style.left = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
    } catch {
      setCopied(true)
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Connect" title={contact.heading} />

        <GlowCard
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          hoverLift={0}
          className="rounded-2xl p-6 sm:p-10"
        >
          <p className="max-w-2xl text-base sm:text-[17px] leading-relaxed text-[#4B5563]">
            {contact.copy}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <MagneticButton className="w-full">
              <a
                href={socialLinks.mailto}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] hover:brightness-110 shadow-lg shadow-[#1E3A8A]/20 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </MagneticButton>

            <MagneticButton className="w-full">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[#111827] bg-[#FAF8F5] border border-[#1E3A8A]/18 hover:border-[#1E3A8A]/45 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <LinkedInIcon className="w-4 h-4 shrink-0 text-[#1E3A8A]" />
                <span>Connect on LinkedIn</span>
              </a>
            </MagneticButton>

            <MagneticButton className="w-full">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[#111827] bg-[#FAF8F5] border border-[#1E3A8A]/18 hover:border-[#1E3A8A]/45 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <GitHubIcon className="w-4 h-4 shrink-0 text-[#111827]" />
                <span>Explore GitHub</span>
              </a>
            </MagneticButton>

            <MagneticButton className="w-full">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-mono font-medium text-[#111827] bg-white border border-[#1E3A8A]/20 hover:border-[#EA580C]/50 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                {copied ? (
                  <Check className="w-4 h-4 shrink-0 text-[#059669]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4 shrink-0 text-[#4B5563]" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </MagneticButton>
          </div>

          <div className="mt-5 pt-4 border-t border-[#1E3A8A]/10 flex flex-wrap items-center gap-3 text-xs font-mono text-[#4B5563]">
            <span>Coding Profile:</span>
            <a
              href={socialLinks.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#111827] font-semibold hover:text-[#EA580C] transition-colors"
            >
              <LeetCodeIcon className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>LeetCode (ankit9884)</span>
            </a>
          </div>
        </GlowCard>
      </div>

      {/* Confirmation Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#059669]/40 shadow-xl text-sm text-[#111827]"
          >
            <Check className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
            <span>
              Copied <span className="font-mono font-semibold text-[#1E3A8A]">{contact.email}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
