import { ArrowUp } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const FOOTER_WORDMARK = Array.from('ANKIT KUMAR')

export default function Footer() {
  const { contact, footer, hero, projects, resumeUrl, socialLinks } = portfolioData

  return (
    <footer className="relative z-10 bg-[#0E0E0E] text-white pt-16 pb-10 overflow-hidden">
      <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
          <div className="lg:col-span-5">
            <a
              href={socialLinks.mailto}
              className="font-display font-medium text-2xl sm:text-[1.75rem] tracking-tight text-white hover:text-[#D4D4D8] transition-colors break-all"
            >
              {contact.email}
            </a>
            <p className="mt-2 text-xs sm:text-sm text-[#9A9A9A]">
              {hero.location}
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-3">
              WORK
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D4D4D8]">
              {projects.map((proj) => (
                <li key={proj.id}>
                  <a
                    href={`#project-${proj.id}`}
                    className="hover:text-white transition-colors"
                  >
                    {proj.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-3">
              ELSEWHERE
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D4D4D8]">
              <li>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={socialLinks.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LeetCode
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-3">
              CONTACT
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D4D4D8]">
              <li>
                <a href={socialLinks.mailto} className="hover:text-white transition-colors">
                  Email
                </a>
              </li>
              <li>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Resume (PDF)
                </a>
              </li>
              <li>
                <a
                  href="#hero"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Back to top</span>
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean White Wordmark with Charcoal-Grey Per-Letter Hover */}
        <div
          aria-hidden="true"
          className="pt-4 pb-6 border-b border-white/[0.12] font-display font-bold uppercase tracking-[-0.04em] text-[clamp(2.4rem,13.2vw,12.8rem)] leading-[0.86] text-center select-none whitespace-nowrap"
        >
          {FOOTER_WORDMARK.map((char, idx) => (
            <span
              key={idx}
              className="inline-block text-white hover:text-[#71717A] transition-colors duration-200 cursor-default"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B6B6B]">
          <span>Java Backend &amp; Full-Stack Engineer</span>
          <span>{footer.text}</span>
        </div>
      </div>
    </footer>
  )
}
