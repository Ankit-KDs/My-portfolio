import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Copy } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons'
import MagneticButton from './MagneticButton'

export default function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const { contact, hero, socialLinks } = portfolioData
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
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#FFFFFF] text-[#0E0E0E] border-t border-[#E3E1DB]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="relative inline-block mb-6"
        >
          <div className="w-20 h-20 rounded-full bg-[#F6F5F1] border border-[#E3E1DB] shadow-md overflow-hidden">
            <img
              src={hero.profileImage}
              alt={hero.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#3DDC84] ring-2 ring-white"
          />
        </motion.div>

        <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-[#0E0E0E]">
          Have something to build?
          <span className="block text-[#A3A3A3] font-medium mt-1">
            Let&apos;s make it real.
          </span>
        </h2>

        <p className="mt-5 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-[#6B6B6B]">
          {contact.copy}
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl mx-auto">
          <MagneticButton className="w-full">
            <a
              href={socialLinks.mailto}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-medium text-white bg-[#0E0E0E] hover:bg-[#2F55FF] transition-colors shadow-sm"
            >
              <span>Email Ankit</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </MagneticButton>

          <MagneticButton className="w-full">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-medium text-[#0E0E0E] bg-white border border-[#E3E1DB] hover:border-[#0E0E0E] transition-colors"
            >
              <LinkedInIcon className="w-3.5 h-3.5 shrink-0" />
              <span>LinkedIn</span>
            </a>
          </MagneticButton>

          <MagneticButton className="w-full">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-medium text-[#0E0E0E] bg-white border border-[#E3E1DB] hover:border-[#0E0E0E] transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
              <span>GitHub</span>
            </a>
          </MagneticButton>

          <MagneticButton className="w-full">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-mono font-medium text-[#0E0E0E] bg-white border border-[#E3E1DB] hover:border-[#0E0E0E] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 shrink-0 text-[#6B6B6B]" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied!' : 'Copy Email'}</span>
            </button>
          </MagneticButton>
        </div>

        <div className="mt-6 inline-flex items-center gap-2 text-xs font-mono text-[#6B6B6B]">
          <span>Coding Profile:</span>
          <a
            href={socialLinks.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#0E0E0E] font-semibold hover:text-[#2F55FF] transition-colors"
          >
            <LeetCodeIcon className="w-3.5 h-3.5" />
            <span>LeetCode (ankit9884)</span>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 flex items-center justify-center sm:justify-start gap-2.5 px-4 py-3 rounded-full bg-[#0E0E0E] border border-white/15 shadow-2xl text-sm text-white"
          >
            <Check className="w-4 h-4 text-[#3DDC84] shrink-0" aria-hidden="true" />
            <span>
              Copied <span className="font-mono font-semibold text-[#D4D4D8]">{contact.email}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
