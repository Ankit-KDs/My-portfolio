import { motion, useReducedMotion } from 'framer-motion'

function BlurWords({ text, className = '', baseDelay = 0, shouldReduceMotion }) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((word, idx) =>
        shouldReduceMotion ? (
          <span key={idx}>{word}{idx < words.length - 1 ? ' ' : ''}</span>
        ) : (
          <motion.span
            key={idx}
            initial={{ opacity: 0, filter: 'blur(8px)', y: 12 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              duration: 0.45,
              delay: baseDelay + idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block mr-[0.26em] last:mr-0"
          >
            {word}
          </motion.span>
        )
      )}
    </span>
  )
}

export default function SectionHeading({
  eyebrow,
  title,
  mutedTitle,
  subtitle,
  align = 'center',
}) {
  const shouldReduceMotion = useReducedMotion()
  const isCenter = align === 'center'

  return (
    <div className={`mb-10 sm:mb-14 ${isCenter ? 'text-center mx-auto max-w-2xl' : ''}`}>
      {eyebrow && (
        <div
          className={`flex items-center gap-2.5 mb-3 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span className="w-5 h-px bg-[#9A9A9A]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B6B6B]">
            {eyebrow}
          </span>
          {isCenter && <span className="w-5 h-px bg-[#9A9A9A]" aria-hidden="true" />}
        </div>
      )}

      <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight leading-[1.08] text-[#0E0E0E]">
        {mutedTitle && (
          <BlurWords
            text={mutedTitle}
            className="block text-[#9A9A9A] font-medium"
            baseDelay={0}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
        <BlurWords
          text={title}
          baseDelay={mutedTitle ? 0.14 : 0}
          shouldReduceMotion={shouldReduceMotion}
        />
      </h2>

      {subtitle && (
        <p className="mt-3 text-sm sm:text-[15px] text-[#6B6B6B] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
