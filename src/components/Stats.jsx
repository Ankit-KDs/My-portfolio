import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

function AnimatedCounter({ value, suffix, shouldReduceMotion }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? value : 0)

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value)
      return undefined
    }
    if (!isInView) return undefined

    const controls = animate(0, value, {
      duration: value > 20 ? 1.2 : 0.7,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    })

    return () => controls.stop()
  }, [isInView, shouldReduceMotion, value])

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section aria-label="Highlights" className="py-4 sm:py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="glass-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1E3A8A]/10"
        >
          {portfolioData.stats.map((stat) => {
            const content = (
              <>
                <div className="font-display font-bold text-3xl sm:text-4xl tracking-tight inline-flex items-center gap-1.5 text-transparent bg-clip-text bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                  {stat.href && (
                    <ArrowUpRight
                      className="w-4 h-4 text-[#EA580C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-1.5 text-sm text-[#4B5563] group-hover:text-[#111827] font-medium transition-colors">
                  {stat.label}
                </p>
              </>
            )

            if (stat.href) {
              return (
                <a
                  key={stat.id}
                  href={stat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 sm:py-1 sm:px-6 first:pt-1 last:pb-1 flex flex-col items-center justify-center text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] rounded-lg"
                >
                  {content}
                </a>
              )
            }

            return (
              <div
                key={stat.id}
                className="py-4 sm:py-1 sm:px-6 first:pt-1 last:pb-1 flex flex-col items-center justify-center text-center"
              >
                {content}
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
