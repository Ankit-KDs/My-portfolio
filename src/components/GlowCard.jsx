import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function GlowCard({
  children,
  className = '',
  as = 'div',
  onClick,
  initial,
  whileInView,
  viewport,
  transition,
  hoverLift = -3,
}) {
  const shouldReduceMotion = useReducedMotion()
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false })
  const MotionTag = motion[as] || motion.div

  const handleMouseMove = (event) => {
    if (shouldReduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    setPointer({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    })
  }

  return (
    <MotionTag
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={transition}
      whileHover={shouldReduceMotion || !hoverLift ? undefined : { y: hoverLift }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((prev) => ({ ...prev, active: false }))}
      className={`studio-card relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${pointer.x}px ${pointer.y}px, rgba(47, 85, 255, 0.05), rgba(14, 14, 14, 0.03) 50%, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  )
}
