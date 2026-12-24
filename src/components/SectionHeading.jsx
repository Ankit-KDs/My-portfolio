import { motion, useReducedMotion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, subtitle }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10"
    >
      <div className="flex items-start gap-4">
        <motion.span
          aria-hidden="true"
          initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          className="mt-1 w-1 h-11 origin-top rounded-full bg-gradient-to-b from-[#1E3A8A] to-[#EA580C] shrink-0"
        />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#EA580C] font-semibold">
            {eyebrow}
          </p>
          <h2 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#111827] tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm sm:text-base text-[#4B5563]">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
