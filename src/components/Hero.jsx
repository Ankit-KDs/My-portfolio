import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, Code2, FolderKanban, Mail, Sparkles, Star } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons'
import MagneticButton from './MagneticButton'

function useTypingLoop(roles, shouldReduceMotion) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [charCount, setCharCount] = useState(roles[0].length)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion) return undefined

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

  return shouldReduceMotion ? roles[0] : roles[roleIndex].slice(0, charCount)
}

function KineticBackdropWord({ word, shouldReduceMotion }) {
  const letters = Array.from(word)

  return (
    <div className="relative w-full h-[0.94em] overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={word}
          aria-hidden="true"
          className="absolute inset-0 w-full flex justify-center items-center select-none"
        >
          {letters.map((char, idx) => (
            <span
              key={`${word}-${idx}`}
              style={{ clipPath: 'inset(-4% -10% 0 -10%)' }}
              className="inline-block overflow-hidden"
            >
              <motion.span
                initial={shouldReduceMotion ? { y: 0 } : { y: '105%' }}
                animate={{ y: '0%' }}
                exit={shouldReduceMotion ? { y: 0 } : { y: '-105%' }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.022,
                  ease: [0.7, 0, 0.2, 1],
                }}
                className="inline-block text-[#0E0E0E]/75 hover:text-[#0E0E0E] transition-colors duration-200 pointer-events-auto cursor-default"
              >
                {char}
              </motion.span>
            </span>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const { hero, socialLinks, stats } = portfolioData
  const typedRole = useTypingLoop(hero.roles, shouldReduceMotion)

  const [mode, setMode] = useState('developer')
  const [userInteracted, setUserInteracted] = useState(false)

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bwY = useTransform(scrollYProgress, [0, 1], ['0vh', '-14vh'])
  const bwScale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const bwOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15])

  // Subtle Kabir Sen style auto-switch until user manually taps the toggle
  useEffect(() => {
    if (shouldReduceMotion || userInteracted) return undefined
    const firstTimer = setTimeout(() => {
      setMode('portfolio')
    }, 1700)
    const interval = setInterval(() => {
      setMode((prev) => (prev === 'developer' ? 'portfolio' : 'developer'))
    }, 3400)
    return () => {
      clearTimeout(firstTimer)
      clearInterval(interval)
    }
  }, [shouldReduceMotion, userInteracted])

  const isDeveloper = mode === 'developer'
  const bigBackdropWord = isDeveloper ? 'DEVELOPER' : 'PORTFOLIO'

  const handleSelectMode = (nextMode) => {
    setUserInteracted(true)
    setMode(nextMode)
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-[#FFFFFF] text-[#0E0E0E] pt-2 pb-12 sm:pb-16 lg:min-h-[calc(100vh-4.6rem)] flex flex-col justify-between"
    >
      {/* Swiss Graph Grid + Registration Crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(#EFEFEF 1px, transparent 1px), linear-gradient(90deg, #EFEFEF 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          backgroundPosition: 'center -1px',
          maskImage:
            'radial-gradient(ellipse 76% 80% at 50% 44%, #000 32%, transparent 84%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 76% 80% at 50% 44%, #000 32%, transparent 84%)',
        }}
      />

      {/* Full-Viewport Width Edge-to-Edge Kinetic Wordmark (100vw, syncs with toggle) */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: bwY, scale: bwScale, opacity: bwOpacity }
        }
        className="relative z-10 w-full px-2 sm:px-5 pt-4 sm:pt-7 lg:pt-8 font-display font-extrabold uppercase tracking-[-0.045em] text-[15.6vw] sm:text-[15.8vw] lg:text-[15.5vw] leading-[0.88] text-center"
      >
        <KineticBackdropWord
          word={bigBackdropWord}
          shouldReduceMotion={shouldReduceMotion}
        />
      </motion.div>

      {/* Main Content Wrapper Over & Around Portrait Cutout */}
      <div className="relative flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 flex flex-col justify-between">
        <div className="relative -mt-6 sm:-mt-14 lg:-mt-28 flex flex-col items-center justify-end">
          {/* Floating Micro-Pills Around Portrait (matched bob cadence) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0, y: [0, -7, 0] }
            }
            transition={{
              opacity: { duration: 0.5, delay: 0.2 },
              x: { duration: 0.5, delay: 0.2 },
              y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
            }}
            className="hidden lg:inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/88 backdrop-blur-md shadow-[0_18px_36px_-14px_rgba(0,0,0,0.22),0_0_0_1px_rgba(0,0,0,0.05)] absolute left-[24%] top-[36%] z-30"
          >
            <span className="w-6 h-6 rounded-full bg-[#0E0E0E] text-white grid place-items-center">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-[#0E0E0E]">Java → Spring Boot</span>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0, y: [0, 7, 0] }
            }
            transition={{
              opacity: { duration: 0.5, delay: 0.25 },
              x: { duration: 0.5, delay: 0.25 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.1 },
            }}
            className="hidden lg:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/88 backdrop-blur-md shadow-[0_18px_36px_-14px_rgba(0,0,0,0.22),0_0_0_1px_rgba(0,0,0,0.05)] absolute right-[20%] top-[43%] z-30"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
            <span className="text-xs font-medium text-[#0E0E0E]">74.56ms p95 · Live</span>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, x: 0, y: [0, -6, 0] }
            }
            transition={{
              opacity: { duration: 0.5, delay: 0.32 },
              x: { duration: 0.5, delay: 0.32 },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
            }}
            className="hidden lg:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/88 backdrop-blur-md shadow-[0_18px_36px_-14px_rgba(0,0,0,0.22),0_0_0_1px_rgba(0,0,0,0.05)] absolute right-[22%] bottom-[22%] z-30"
          >
            <span className="w-5 h-5 rounded-full bg-[#0E0E0E] text-white grid place-items-center">
              <Star className="w-3 h-3" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-[#0E0E0E]">150+ LeetCode</span>
          </motion.div>

          {/* Cutout Portrait Centered Over Backdrop Wordmark */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex justify-center pointer-events-none"
          >
            <img
              src={hero.profileImage}
              alt="Ankit Kumar"
              className="h-[270px] sm:h-[360px] lg:h-[490px] w-auto max-w-[90vw] object-contain object-bottom select-none drop-shadow-[0_22px_36px_rgba(0,0,0,0.16)] [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
            />
          </motion.div>
        </div>

        {/* Bottom Flanking Editorial Columns */}
        <div className="relative z-30 mt-2 lg:-mt-40 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          {/* Bottom-Left Headline, Status, Toggle & Actions */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <h1 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight leading-[1.12]">
              <span
                className={`block transition-colors duration-500 ${
                  isDeveloper ? 'text-[#0E0E0E]' : 'text-[#9A9A9A]'
                }`}
              >
                {isDeveloper ? 'I architect in Java.' : hero.name}
              </span>
              <span
                className={`block transition-colors duration-500 ${
                  isDeveloper ? 'text-[#9A9A9A]' : 'text-[#0E0E0E]'
                }`}
              >
                {isDeveloper ? 'I ship it in Spring Boot.' : typedRole}
              </span>
            </h1>

            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-[#E3E1DB] shadow-xs text-[11px] font-medium text-[#555555]">
              <span className="w-2 h-2 rounded-full bg-[#3DDC84]" aria-hidden="true" />
              <span>
                {hero.name} · {hero.status}
              </span>
            </div>

            <p className="mt-2.5 text-xs sm:text-sm text-[#6B6B6B] max-w-md mx-auto lg:mx-0 leading-relaxed">
              {hero.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex flex-col items-center lg:items-start">
                <div
                  role="group"
                  aria-label="Hero mode switcher"
                  className="inline-flex p-1 rounded-full bg-white border border-[#E3E1DB] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.2)]"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectMode('developer')}
                    className={`relative px-3.5 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isDeveloper ? 'text-white' : 'text-[#6B6B6B] hover:text-[#0E0E0E]'
                    }`}
                  >
                    {isDeveloper && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : 'heroSwitchPill'}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0E0E0E]"
                      />
                    )}
                    <Code2 className="w-3.5 h-3.5 relative z-10" aria-hidden="true" />
                    <span className="relative z-10">Developer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectMode('portfolio')}
                    className={`relative px-3.5 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      !isDeveloper ? 'text-white' : 'text-[#6B6B6B] hover:text-[#0E0E0E]'
                    }`}
                  >
                    {!isDeveloper && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : 'heroSwitchPill'}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0E0E0E]"
                      />
                    )}
                    <FolderKanban className="w-3.5 h-3.5 relative z-10" aria-hidden="true" />
                    <span className="relative z-10">Portfolio</span>
                  </button>
                </div>

                <span
                  className={`mt-1.5 font-mono text-[10px] text-[#9A9A9A] tracking-wider lowercase transition-opacity duration-300 ${
                    userInteracted ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  tap to switch
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 self-start mt-1">
                <MagneticButton>
                  <a
                    href={hero.ctas.primary.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium text-white bg-[#0E0E0E] hover:bg-[#2F55FF] transition-colors shadow-sm"
                  >
                    <span>{hero.ctas.primary.label}</span>
                    <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </MagneticButton>
                <a
                  href={hero.ctas.tertiary.href}
                  className="inline-flex items-center px-3.5 py-2.5 rounded-full text-xs font-medium text-[#0E0E0E] bg-white border border-[#E3E1DB] hover:border-[#0E0E0E] transition-colors"
                >
                  {hero.ctas.tertiary.label}
                </a>
              </div>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

          {/* Bottom-Right Metrics & Socials */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end gap-4">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-3 w-full lg:w-auto text-center lg:text-right">
              {stats.map((stat) => {
                const inner = (
                  <>
                    <div className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[#0E0E0E] group-hover:text-[#2F55FF] transition-colors">
                      {stat.value}
                      {stat.suffix}
                    </div>
                    <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#6B6B6B]">
                      {stat.label}
                    </div>
                  </>
                )

                return stat.href ? (
                  <a
                    key={stat.id}
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E] rounded"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={stat.id}>{inner}</div>
                )
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="p-2 rounded-full bg-white border border-[#E3E1DB] text-[#555555] hover:text-[#0E0E0E] hover:border-[#0E0E0E] transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-2 rounded-full bg-white border border-[#E3E1DB] text-[#555555] hover:text-[#0E0E0E] hover:border-[#0E0E0E] transition-colors"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={socialLinks.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="p-2 rounded-full bg-white border border-[#E3E1DB] text-[#555555] hover:text-[#0E0E0E] hover:border-[#0E0E0E] transition-colors"
                >
                  <LeetCodeIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={socialLinks.mailto}
                  aria-label="Send email to Ankit Kumar"
                  className="p-2 rounded-full bg-white border border-[#E3E1DB] text-[#555555] hover:text-[#0E0E0E] hover:border-[#0E0E0E] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#6B6B6B]">
                <span className="w-px h-7 bg-[#E3E1DB] relative overflow-hidden" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <motion.span
                      animate={{ y: ['-100%', '200%'] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                      className="block w-full h-1/2 bg-[#0E0E0E]"
                    />
                  )}
                </span>
                <span>SCROLL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
