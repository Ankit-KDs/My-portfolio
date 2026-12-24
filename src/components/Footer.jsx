import { ArrowUp, Mail } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons'

export default function Footer() {
  const { footer, socialLinks } = portfolioData

  return (
    <footer className="bg-white/70 border-t border-[#1E3A8A]/12 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-5">
        <a
          href="#hero"
          className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.2em] text-[#4B5563] hover:text-[#1E3A8A] transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Top</span>
        </a>

        <div className="flex items-center gap-3">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#1E3A8A]/15 text-[#4B5563] hover:text-[#1E3A8A] hover:border-[#1E3A8A]/40 transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>

          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#1E3A8A]/15 text-[#4B5563] hover:text-[#1E3A8A] hover:border-[#1E3A8A]/40 transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>

          <a
            href={socialLinks.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#1E3A8A]/15 text-[#4B5563] hover:text-[#EA580C] hover:border-[#EA580C]/40 transition-colors"
          >
            <LeetCodeIcon className="w-4 h-4" />
          </a>

          <a
            href={socialLinks.mailto}
            aria-label="Email"
            className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#1E3A8A]/15 text-[#4B5563] hover:text-[#1E3A8A] hover:border-[#1E3A8A]/40 transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <p className="text-xs sm:text-sm text-[#4B5563] text-center">
          {footer.text}
        </p>
      </div>
    </footer>
  )
}
