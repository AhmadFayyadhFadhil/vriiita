import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ContourBg from '../common/ContourBg'
import { useLanguage } from '../../context/LanguageContext'

export default function HeroSection({ profile }) {
  const { t } = useLanguage()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const textX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  const outlineText = (profile?.hero_outline_text || 'PORTFOLIO SHOWCASE').toUpperCase()
  const repeated = `${outlineText}   •   ${outlineText}   •   `
  const heroImage = profile?.hero_image_url

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen w-full items-end justify-center overflow-hidden bg-[#eef4fc] pt-24 transition-colors duration-300 dark:bg-[#070b14]"
    >
      <ContourBg />

      {/* Ambient Persib Blue + Sky Glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] z-[5] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1d63dc]/14 blur-[110px] dark:bg-[#1d63dc]/26"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[58%] top-[36%] z-[5] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7dd3fc]/20 blur-[90px] dark:bg-[#38bdf8]/14"
      />

      {/* Giant hollow/outlined display text behind portrait */}
      <motion.div
        style={{ x: textX }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 overflow-hidden"
      >
        <div className="flex w-max animate-hero-drift items-center">
          <span className="hero-outline-text font-display text-[22vw] font-bold leading-none tracking-[-0.04em] md:text-[18vw] lg:text-[15vw]">
            {repeated}
          </span>
          <span className="hero-outline-text font-display text-[22vw] font-bold leading-none tracking-[-0.04em] md:text-[18vw] lg:text-[15vw]">
            {repeated}
          </span>
        </div>
      </motion.div>

      {/* Center portrait cutout layered in front of outline text */}
      <motion.div
        style={{ y: portraitY }}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex w-full max-w-2xl items-end justify-center px-6"
      >
        {heroImage ? (
          <img
            src={heroImage}
            alt={profile?.full_name || 'Portrait'}
            className="portrait-mask max-h-[90vh] w-auto select-none object-contain object-bottom drop-shadow-[0_28px_60px_rgba(29,99,220,0.28)]"
          />
        ) : (
          /* Editorial monogram silhouette placeholder until portrait uploaded in /admin */
          <div className="portrait-mask relative flex h-[72vh] w-[min(420px,82vw)] flex-col items-center justify-end overflow-hidden rounded-t-[200px] border-x border-t border-black/10 bg-gradient-to-b from-black/[0.06] via-black/[0.03] to-transparent dark:border-white/10 dark:from-white/[0.09] dark:via-white/[0.03] dark:to-transparent">
            <div className="mb-20 flex flex-col items-center gap-3 text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-black/15 bg-white/60 font-display text-5xl font-bold text-[#0e0e0e] backdrop-blur-md dark:border-white/20 dark:bg-white/10 dark:text-white">
                {(profile?.display_name || 'V').charAt(0).toUpperCase()}
              </div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.24em] text-[#5c6168] dark:text-zinc-400">
                {profile?.display_name || 'VRITA'}
              </p>
              <p className="max-w-[220px] text-[11px] text-[#767b82] dark:text-zinc-500">
                {t('hero.uploadHint')}
              </p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Subtle bottom-left intro pill */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6 }}
        className="absolute bottom-8 left-6 z-30 hidden max-w-xs md:block lg:left-12"
      >
        <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#5c6168] dark:text-zinc-400">
          {profile?.full_name || 'Creative Developer'}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#767b82] dark:text-zinc-500">
          {profile?.location || 'Indonesia'}
        </p>
      </motion.div>

      {/* Bottom-right vertical scroll indicator */}
      <motion.a
        href="#work"
        onClick={(e) => {
          e.preventDefault()
          document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute bottom-8 right-6 z-30 flex flex-col items-center gap-3 text-[#5c6168] transition-colors hover:text-[#0e0e0e] lg:right-12 dark:text-zinc-400 dark:hover:text-white"
      >
        <span className="h-14 w-[1.5px] overflow-hidden bg-black/15 dark:bg-white/15">
          <span className="block h-full w-full bg-current animate-scroll-line" />
        </span>
        <span className="font-mono-label text-[9px] uppercase tracking-[0.28em] [writing-mode:vertical-rl]">
          {t('hero.scrollDown')}
        </span>
      </motion.a>
    </section>
  )
}
