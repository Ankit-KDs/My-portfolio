import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { portfolioData } from '../data/portfolio'
import GlowCard from './GlowCard'
import SectionHeading from './SectionHeading'

function ScrollLitLine({ text, index, total, progress, shouldReduceMotion, highlight }) {
  const start = (index / total) * 0.72
  const end = Math.min(1, start + 0.32)
  const opacity = useTransform(progress, [start, end], [0.55, 1])

  if (shouldReduceMotion) {
    return (
      <span className={highlight ? 'text-[#111827] font-medium' : 'text-[#4B5563]'}>
        {text}{' '}
      </span>
    )
  }

  return (
    <motion.span
      style={{ opacity }}
      className={`transition-colors ${highlight ? 'text-[#111827] font-medium' : 'text-[#4B5563]'}`}
    >
      {text}{' '}
    </motion.span>
  )
}

export default function About() {
  const shouldReduceMotion = useReducedMotion()
  const { about, hero } = portfolioData
  const textRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.95', 'end 0.72'],
  })

  const paragraphLines = about.paragraphs.map((p) =>
    p.split(/(?<=\.)\s+/).filter(Boolean)
  )
  const totalLines = paragraphLines.reduce((acc, arr) => acc + arr.length, 0)

  let runningIndex = 0

  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Profile" title={about.heading} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left column: scroll-lit line-by-line bio */}
          <GlowCard
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            hoverLift={0}
            className="lg:col-span-7 rounded-2xl p-6 sm:p-8 flex flex-col justify-center"
          >
            <div
              aria-hidden="true"
              className="absolute left-0 top-6 bottom-6 w-[3px] rounded-r bg-gradient-to-b from-[#1E3A8A] to-[#EA580C]"
            />
            <div
              ref={textRef}
              className="space-y-5 text-base sm:text-[17px] leading-relaxed pl-2"
            >
              {paragraphLines.map((sentences, pIdx) => (
                <p key={pIdx}>
                  {sentences.map((sentence, sIdx) => {
                    const currentIdx = runningIndex++
                    return (
                      <ScrollLitLine
                        key={`${pIdx}-${sIdx}`}
                        text={sentence}
                        index={currentIdx}
                        total={totalLines}
                        progress={scrollYProgress}
                        shouldReduceMotion={shouldReduceMotion}
                        highlight={pIdx === 0}
                      />
                    )
                  })}
                </p>
              ))}
            </div>
          </GlowCard>

          {/* Right column: crisp dark code-window card contrasting cleanly on Ivory */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-5 rounded-2xl bg-[#0F172A] border border-[#1E3A8A]/25 shadow-xl shadow-[#111827]/10 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-white/[0.03]">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/85" />
              </div>
              <span className="font-mono text-xs text-[#94A3B8]">
                profile.json
              </span>
              <span className="w-10" aria-hidden="true" />
            </div>

            <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto text-[#CBD5E1] flex-1 flex items-center">
              <pre className="w-full whitespace-pre-wrap break-words">
                <code>
                  <span className="text-[#94A3B8]">{'{\n'}</span>
                  {'  '}
                  <span className="text-[#93C5FD]">&quot;name&quot;</span>
                  {': '}
                  <span className="text-[#34D399]">&quot;{hero.name}&quot;</span>
                  {',\n  '}
                  <span className="text-[#93C5FD]">&quot;role&quot;</span>
                  {': '}
                  <span className="text-[#34D399]">&quot;{hero.roles[0]}&quot;</span>
                  {',\n  '}
                  <span className="text-[#93C5FD]">&quot;location&quot;</span>
                  {': '}
                  <span className="text-[#34D399]">&quot;{hero.location}&quot;</span>
                  {',\n  '}
                  <span className="text-[#93C5FD]">&quot;coreStack&quot;</span>
                  {': [\n    '}
                  <span className="text-[#FDBA74]">&quot;Java&quot;</span>
                  {', '}
                  <span className="text-[#FDBA74]">&quot;Spring Boot&quot;</span>
                  {', '}
                  <span className="text-[#FDBA74]">&quot;Spring Security&quot;</span>
                  {',\n    '}
                  <span className="text-[#FDBA74]">&quot;JWT&quot;</span>
                  {', '}
                  <span className="text-[#FDBA74]">&quot;Hibernate (JPA)&quot;</span>
                  {', '}
                  <span className="text-[#FDBA74]">&quot;MySQL&quot;</span>
                  {'\n  ],\n  '}
                  <span className="text-[#93C5FD]">&quot;cloudAndTools&quot;</span>
                  {': [\n    '}
                  <span className="text-[#FDBA74]">&quot;Docker&quot;</span>
                  {', '}
                  <span className="text-[#FDBA74]">&quot;Render&quot;</span>
                  {', '}
                  <span className="text-[#FDBA74]">&quot;Railway&quot;</span>
                  {', '}
                  <span className="text-[#FDBA74]">&quot;Git&quot;</span>
                  {', '}
                  <span className="text-[#FDBA74]">&quot;Apache Maven&quot;</span>
                  {'\n  ],\n  '}
                  <span className="text-[#93C5FD]">&quot;status&quot;</span>
                  {': '}
                  <span className="text-[#34D399]">&quot;{hero.status}&quot;</span>
                  {'\n'}
                  <span className="text-[#94A3B8]">{'}'}</span>
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
