import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Code2, FolderKanban, Mail, Sparkles, Star } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons'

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

function useEdgeToEdgeWordSize(containerRef, words) {
  const [fontSize, setFontSize] = useState(180)
  const rulerRef = useRef(null)

  useLayoutEffect(() => {
    const compute = () => {
      const container = containerRef.current
      const ruler = rulerRef.current
      if (!container || !ruler) return

      const width = container.clientWidth
      if (!width) return

      let maxMeasured = 0
      words.forEach((word) => {
        ruler.textContent = word
        maxMeasured = Math.max(maxMeasured, ruler.getBoundingClientRect().width)
      })

      if (maxMeasured > 0) {
        const targetRatio = width < 640 ? 0.94 : 0.96
        const computed = Math.floor((width * targetRatio * 100) / maxMeasured)
        setFontSize(Math.max(42, Math.min(340, computed)))
      }
    }

    compute()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(compute) : null
    if (ro && containerRef.current) ro.observe(containerRef.current)
    window.addEventListener('resize', compute)

    if (document.fonts?.ready) {
      document.fonts.ready.then(compute).catch(() => {})
    }

    return () => {
      if (ro) ro.disconnect()
      window.removeEventListener('resize', compute)
    }
  }, [containerRef, words])

  return { fontSize, rulerRef }
}

function KineticBackdropWord({ word, fontSize, shouldReduceMotion }) {
  const letters = Array.from(word)

  return (
    <div
      style={{ fontSize: `${fontSize}px`, height: '0.94em' }}
      className="relative w-full overflow-hidden font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.88] text-center"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={word}
          aria-hidden="true"
          className="absolute inset-0 w-full flex justify-center items-center select-none whitespace-nowrap"
        >
          {letters.map((char, idx) => (
            <span
              key={`${word}-${idx}`}
              style={{ clipPath: 'inset(-4% -12% 0 -12%)' }}
              className="inline-block overflow-hidden"
            >
              <motion.span
                initial={shouldReduceMotion ? { y: 0 } : { y: '105%' }}
                animate={{ y: '0%' }}
                exit={shouldReduceMotion ? { y: 0 } : { y: '-105%' }}
                transition={{
                  duration: 0.54,
                  delay: idx * 0.024,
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
  const { fontSize, rulerRef } = useEdgeToEdgeWordSize(heroRef, ['DEVELOPER', 'PORTFOLIO'])

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bwY = useTransform(scrollYProgress, [0, 1], ['0vh', '-14vh'])
  const bwScale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const bwOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.14])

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
      className="relative overflow-hidden bg-[#FFFFFF] text-[#0E0E0E] lg:h-[calc(100vh-74px)] lg:min-h-[650px] lg:max-h-[900px] pb-10 lg:pb-0 flex flex-col justify-between"
    >
      {/* Hidden Typography Width Ruler for Edge-to-Edge Sizing */}
      <span
        ref={rulerRef}
        aria-hidden="true"
        className="pointer-events-none fixed -top-[9999px] left-0 invisible whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.88]"
        style={{ fontSize: '100px' }}
      />

      {/* Swiss Graph Grid */}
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

      {/* Full-Viewport Width Edge-to-Edge Kinetic Wordmark (96% width) */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: bwY, scale: bwScale, opacity: bwOpacity }
        }
        className="relative lg:absolute lg:inset-x-0 lg:top-[7%] z-10 w-full pt-4 sm:pt-6 lg:pt-0"
      >
        <KineticBackdropWord
          word={bigBackdropWord}
          fontSize={fontSize}
          shouldReduceMotion={shouldReduceMotion}
        />
      </motion.div>

      {/* Center Commanding Cutout Portrait Stage */}
      <div className="relative lg:absolute lg:inset-0 flex flex-col items-center justify-end pointer-events-none z-20 -mt-7 sm:-mt-8 lg:mt-0">
        {/* Floating Micro-Pills Around Larger Portrait */}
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
          className="hidden lg:inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md shadow-[0_18px_36px_-14px_rgba(0,0,0,0.22),0_0_0_1px_rgba(0,0,0,0.05)] absolute left-[24%] xl:left-[28%] top-[48%] z-30"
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
          className="hidden lg:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md shadow-[0_18px_36px_-14px_rgba(0,0,0,0.22),0_0_0_1px_rgba(0,0,0,0.05)] absolute right-[20%] xl:right-[24%] top-[53%] z-30"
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
          className="hidden lg:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md shadow-[0_18px_36px_-14px_rgba(0,0,0,0.22),0_0_0_1px_rgba(0,0,0,0.05)] absolute right-[22%] xl:right-[26%] bottom-[21%] z-30"
        >
          <span className="w-5 h-5 rounded-full bg-[#0E0E0E] text-white grid place-items-center">
            <Star className="w-3 h-3" aria-hidden="true" />
          </span>
          <span className="text-xs font-medium text-[#0E0E0E]">150+ LeetCode</span>
        </motion.div>

        {/* Portrait Image Scaled to Kabir Sen Proportion (~82% of hero stage) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full flex items-end justify-center"
        >
          <img
            src={hero.profileImage}
            alt="Ankit Kumar"
            className="h-[340px] sm:h-[440px] lg:h-[82%] lg:max-h-[760px] w-auto max-w-[92vw] object-contain object-bottom select-none drop-shadow-[0_24px_40px_rgba(0,0,0,0.16)] [mask-image:linear-gradient(to_bottom,black_92%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_92%,transparent_100%)]"
          />
        </motion.div>
      </div>

      {/* Wide Bottom Flanking Columns (Full Viewport Rails) */}
      <div className="relative z-30 max-w-[1640px] w-full mx-auto px-5 sm:px-8 lg:px-14 mt-1 lg:mt-auto lg:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-end pointer-events-none">
        {/* Bottom-Left Headline, Live Badge, and Mode Switcher Only */}
        <div className="lg:col-span-5 text-center lg:text-left pointer-events-auto">
          <h1 className="font-display font-semibold text-[clamp(18px,4.9vw,28px)] sm:text-[1.75rem] lg:text-[1.85rem] tracking-tight leading-[1.18]">
            <span
              className={`h-[1.2em] flex items-center justify-center lg:justify-start whitespace-nowrap transition-colors duration-500 ${
                isDeveloper ? 'text-[#0E0E0E]' : 'text-[#9A9A9A]'
              }`}
            >
              {isDeveloper ? 'I architect in Java.' : hero.name}
            </span>
            <span
              className={`h-[1.2em] flex items-center justify-center lg:justify-start whitespace-nowrap transition-colors duration-500 ${
                isDeveloper ? 'text-[#9A9A9A]' : 'text-[#0E0E0E]'
              }`}
            >
              {isDeveloper ? 'I ship it in Spring Boot.' : typedRole || '\u00A0'}
            </span>
          </h1>

          <div className="mt-3.5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-[#E3E1DB] shadow-xs text-[11px] sm:text-xs font-medium text-[#555555]">
            <span
              className="w-2 h-2 rounded-full bg-[#22C55E] shadow-[0_0_0_3px_rgba(34,197,94,0.18)]"
              aria-hidden="true"
            />
            <span>
              {hero.name} · {hero.status}
            </span>
          </div>

          <div className="mt-4 flex flex-col items-center lg:items-start">
            <div
              role="group"
              aria-label="Hero mode switcher"
              className="inline-flex p-1 rounded-full bg-white border border-[#E3E1DB] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.2)]"
            >
              <button
                type="button"
                onClick={() => handleSelectMode('developer')}
                className={`relative px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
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
                className={`relative px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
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
        </div>

        <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

        {/* Bottom-Right Metrics & Socials */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-end gap-4 pointer-events-auto">
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-3.5 w-full lg:w-auto text-center lg:text-right">
            {stats.map((stat) => {
              const inner = (
                <>
                  <div className="font-display font-semibold text-2xl sm:text-3xl lg:text-[2.1rem] tracking-tight leading-none text-[#0E0E0E] group-hover:text-[#2F55FF] transition-colors">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="mt-1 font-mono text-[10px] tracking-[0.1em] uppercase text-[#6B6B6B]">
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
    </section>
  )
}
