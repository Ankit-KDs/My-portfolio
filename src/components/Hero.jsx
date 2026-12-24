import { useEffect, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons'
import MagneticButton from './MagneticButton'

function useTypingLoop(roles, shouldReduceMotion) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [charCount, setCharCount] = useState(roles[0].length)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion) {
      return undefined
    }

    const currentRole = roles[roleIndex]
    let timeoutId

    if (!isDeleting && charCount < currentRole.length) {
      timeoutId = setTimeout(() => setCharCount((c) => c + 1), 52)
    } else if (!isDeleting && charCount === currentRole.length) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1750)
    } else if (isDeleting && charCount > 0) {
      timeoutId = setTimeout(() => setCharCount((c) => c - 1), 28)
    } else {
      timeoutId = setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((idx) => (idx + 1) % roles.length)
      }, 220)
    }

    return () => clearTimeout(timeoutId)
  }, [charCount, isDeleting, roleIndex, roles, shouldReduceMotion])

  if (shouldReduceMotion) {
    return roles[0]
  }

  return roles[roleIndex].slice(0, charCount)
}

const floatingBadges = [
  {
    label: 'Java',
    dotColor: 'bg-[#1E3A8A]',
    positionClass: 'top-8 left-2 sm:left-4',
    floatOffset: -5,
    duration: 4.4,
    delay: 0.35,
  },
  {
    label: 'Spring Boot',
    dotColor: 'bg-[#EA580C]',
    positionClass: 'top-[54%] right-0 sm:right-2 -translate-y-1/2',
    floatOffset: 6,
    duration: 5.0,
    delay: 0.45,
  },
  {
    label: 'MySQL',
    dotColor: 'bg-[#1E3A8A]',
    positionClass: 'bottom-6 left-3 sm:left-6',
    floatOffset: -5,
    duration: 4.7,
    delay: 0.55,
  },
]

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const { hero, socialLinks } = portfolioData
  const typedRole = useTypingLoop(hero.roles, shouldReduceMotion)
  const [parallaxEnabled, setParallaxEnabled] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.6 })
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.6 })

  const photoX = useTransform(smoothX, [-1, 1], [-10, 10])
  const photoY = useTransform(smoothY, [-1, 1], [-8, 8])
  const ringX = useTransform(smoothX, [-1, 1], [8, -8])
  const ringY = useTransform(smoothY, [-1, 1], [8, -8])
  const badgesX = useTransform(smoothX, [-1, 1], [-14, 14])
  const badgesY = useTransform(smoothY, [-1, 1], [-10, 10])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)')
    const sync = () => setParallaxEnabled(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const isParallaxActive = parallaxEnabled && !shouldReduceMotion

  const handleMouseMove = (event) => {
    if (!isParallaxActive) return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const nameChars = Array.from(hero.name)

  const containerVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion
        ? undefined
        : { staggerChildren: 0.08, delayChildren: 0.04 },
    },
  }

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const letterContainerVariants = {
    hidden: {},
    visible: {
      transition: shouldReduceMotion
        ? undefined
        : { staggerChildren: 0.032, delayChildren: 0.08 },
    },
  }

  const letterVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#FAF8F5] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle dot grid & duo-tone radial wash (Deep Navy left + Warm Amber right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dot-grid-bg opacity-85 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_88%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-20 w-[34rem] h-[24rem] rounded-full bg-[radial-gradient(circle,rgba(30,58,138,0.14)_0%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 w-[34rem] h-[26rem] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.14)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Text Left on Desktop, Below Photo on Mobile */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left"
          >
            {/* Status Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card text-xs sm:text-sm font-mono text-[#111827]">
                <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
                </span>
                <span>{hero.status}</span>
              </div>
            </motion.div>

            {/* Letter-by-letter Name Reveal */}
            <motion.h1
              aria-label={hero.name}
              variants={letterContainerVariants}
              className="mt-5 font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#111827]"
            >
              {nameChars.map((char, index) => (
                <motion.span
                  key={index}
                  aria-hidden="true"
                  variants={letterVariants}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.h1>

            {/* Animated Typing Role Loop */}
            <motion.div
              variants={itemVariants}
              className="mt-3 min-h-[3rem] sm:min-h-[2.5rem] flex items-center justify-center lg:justify-start"
            >
              <p
                className="font-mono text-[15px] sm:text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#1E3A8A] to-[#EA580C]"
                aria-label={hero.roles[0]}
              >
                <span>{typedRole}</span>
                {!shouldReduceMotion && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-5 sm:h-6 ml-1 align-middle bg-[#EA580C] animate-pulse"
                  />
                )}
              </p>
            </motion.div>

            {/* Subtitle & Location */}
            <motion.div variants={itemVariants}>
              <p className="mt-3 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-[#4B5563]">
                {hero.subtitle}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm text-[#4B5563] font-mono">
                <MapPin className="w-4 h-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                <span>{hero.location}</span>
              </div>
            </motion.div>

            {/* Magnetic CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <MagneticButton>
                <a
                  href={hero.ctas.primary.href}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#EA580C] hover:brightness-110 shadow-lg shadow-[#1E3A8A]/20 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <span>{hero.ctas.primary.label}</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={hero.ctas.secondary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#111827] glass-card hover:border-[#1E3A8A]/40 hover:bg-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <Download className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
                  <span>{hero.ctas.secondary.label}</span>
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={hero.ctas.tertiary.href}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-[#4B5563] hover:text-[#1E3A8A] border border-[#1E3A8A]/18 hover:border-[#EA580C]/45 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <span>{hero.ctas.tertiary.label}</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 rounded-lg glass-card text-[#4B5563] hover:text-[#1E3A8A] hover:border-[#1E3A8A]/40 hover:-translate-y-0.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>

              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 rounded-lg glass-card text-[#4B5563] hover:text-[#1E3A8A] hover:border-[#1E3A8A]/40 hover:-translate-y-0.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>

              <a
                href={socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile"
                className="p-2.5 rounded-lg glass-card text-[#4B5563] hover:text-[#EA580C] hover:border-[#EA580C]/40 hover:-translate-y-0.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <LeetCodeIcon className="w-5 h-5" />
              </a>

              <a
                href={socialLinks.mailto}
                aria-label="Send email to Ankit Kumar"
                className="p-2.5 rounded-lg glass-card text-[#4B5563] hover:text-[#1E3A8A] hover:border-[#1E3A8A]/40 hover:-translate-y-0.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          {/* Photo Right on Desktop, Above Name on Mobile */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-[310px] sm:w-[370px] lg:w-[430px] h-[340px] sm:h-[400px] lg:h-[450px] flex items-end justify-center">
              {/* Soft rotating Deep Navy + Warm Amber gradient ring & ambient wash */}
              <motion.div
                aria-hidden="true"
                style={isParallaxActive ? { x: ringX, y: ringY } : undefined}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="absolute w-68 h-68 sm:w-80 sm:h-80 rounded-full bg-[radial-gradient(circle,rgba(30,58,138,0.14)_0%,rgba(234,88,12,0.12)_50%,transparent_75%)] blur-2xl" />
                <motion.div
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 14, repeat: Infinity, ease: 'linear' }
                  }
                  className="w-62 h-62 sm:w-74 sm:h-74 lg:w-80 lg:h-80 rounded-full p-[3px] bg-[conic-gradient(from_0deg,#1E3A8A,#EA580C,#1E3A8A)] opacity-85"
                >
                  <div className="w-full h-full rounded-full bg-[#FAF8F5]" />
                </motion.div>
              </motion.div>

              {/* Floating cutout portrait with parallax & smooth bottom fade into #FAF8F5 */}
              <motion.div
                style={isParallaxActive ? { x: photoX, y: photoY } : undefined}
                className="relative z-10 h-full flex items-end justify-center overflow-visible"
              >
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: [0, -7, 0] }
                  }
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="h-full flex items-end justify-center"
                >
                  <img
                    src={hero.profileImage}
                    alt="Ankit Kumar"
                    className="max-h-[340px] sm:max-h-[400px] lg:max-h-[445px] w-auto object-contain object-bottom scale-[1.08] origin-bottom select-none [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
                  />
                </motion.div>
              </motion.div>

              {/* 3 small floating badges placed safely away from face */}
              <motion.div
                style={isParallaxActive ? { x: badgesX, y: badgesY } : undefined}
                className="pointer-events-none absolute inset-0 z-20"
              >
                {floatingBadges.map((badge) => (
                  <motion.div
                    key={badge.label}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1, scale: 1 }
                        : {
                            opacity: 1,
                            scale: 1,
                            y: [0, badge.floatOffset, 0],
                          }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : {
                            opacity: { duration: 0.4, delay: badge.delay },
                            scale: { duration: 0.4, delay: badge.delay },
                            y: {
                              duration: badge.duration,
                              repeat: Infinity,
                              ease: 'easeInOut',
                              delay: badge.delay,
                            },
                          }
                    }
                    className={`absolute ${badge.positionClass} inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-xs font-mono font-medium text-[#111827] shadow-lg shadow-[#111827]/10 border border-[#1E3A8A]/15`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${badge.dotColor}`}
                      aria-hidden="true"
                    />
                    <span>{badge.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
