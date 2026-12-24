import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'
import { useLanguage } from '../../context/LanguageContext'

export default function Navbar({
  profile,
  onOpenContact,
  isProjectsPage = false,
  activeProjectTab = 'technical',
  onProjectTabChange,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)
  const location = useLocation()
  const { lang, setLang, t } = useLanguage()

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastScrollY.current

      if (currentY < 60 || mobileOpen) {
        setVisible(true)
      } else if (delta > 6 && currentY > 80) {
        setVisible(false)
      } else if (delta < -3) {
        setVisible(true)
      }

      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [mobileOpen])

  const displayName = profile?.display_name || 'VRITA'

  const links = isProjectsPage
    ? [
        { label: t('nav.technical'), href: '#technical' },
        { label: t('nav.digital'), href: '#digital' },
      ]
    : [
        { label: t('nav.work'), href: '#work' },
        { label: t('nav.capabilities'), href: '#capabilities' },
        { label: t('nav.about'), href: '#about' },
        { label: t('nav.awards'), href: '#awards' },
        { label: t('nav.trainings'), href: '#trainings' },
      ]

  const handleNavClick = (e, href) => {
    setMobileOpen(false)
    if (isProjectsPage && onProjectTabChange) {
      e.preventDefault()
      const key = href.replace('#', '')
      onProjectTabChange(key)
      const el = document.getElementById(key)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    if (href.startsWith('#')) {
      e.preventDefault()
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.header
      initial={false}
      animate={{
        y: visible ? 0 : -110,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      {/* Frosted Liquid-Glass Pill Navbar (Midnight Persib Tint) */}
      <nav className="relative flex w-full max-w-6xl items-center justify-between gap-3 rounded-full border border-blue-200/70 bg-white/45 px-3 py-2 shadow-[0_10px_36px_rgba(29,99,220,0.09),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 dark:border-sky-400/20 dark:bg-[#0a1120]/50 dark:shadow-[0_14px_42px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(125,211,252,0.16)]">
        {/* Left: Brand Name */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="flex shrink-0 items-center pl-3"
        >
          <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#0e0e0e] dark:text-white">
            {displayName}
          </span>
        </Link>

        {/* Center links (desktop) */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map((item) => {
            const isActiveTab = isProjectsPage && activeProjectTab === item.href.replace('#', '')
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors ${
                  isActiveTab
                    ? 'text-white'
                    : 'text-[#3f4d63] hover:bg-blue-500/10 hover:text-[#1d63dc] dark:text-[#b4c5de] dark:hover:bg-sky-400/10 dark:hover:text-[#7dd3fc]'
                }`}
              >
                {isActiveTab && (
                  <motion.span
                    layoutId="projectNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#1d63dc] shadow-[0_2px_10px_rgba(29,99,220,0.45)] dark:bg-[#2563eb]"
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </div>

        {/* Right: Language Switch (ENG/IDN) + Theme Toggle + Hire Me */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Compact Glass ENG / IDN Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="relative flex items-center rounded-full border border-black/10 bg-white/45 p-0.5 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.06]"
          >
            {['en', 'id'].map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`relative rounded-full px-2.5 py-1 font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-[#4a5d7a] hover:text-[#1d63dc] dark:text-[#93a8c7] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navLangPill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#1d63dc] shadow-[0_2px_10px_rgba(29,99,220,0.45)] dark:bg-[#2563eb]"
                    />
                  )}
                  {code === 'en' ? 'ENG' : 'IDN'}
                </button>
              )
            })}
          </div>

          <ThemeToggle className="bg-white/45 dark:bg-white/[0.07]" />

          <button
            type="button"
            onClick={onOpenContact}
            className="hidden rounded-full border border-[#1d63dc]/40 bg-[#1d63dc] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_6px_20px_rgba(29,99,220,0.32)] backdrop-blur-sm transition-all duration-300 hover:bg-[#1552be] hover:shadow-[0_8px_26px_rgba(37,99,235,0.48)] sm:inline-flex dark:border-sky-400/35 dark:bg-[#2563eb]/90 dark:hover:bg-[#3b82f6]"
          >
            {t('nav.hireMe')}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/40 text-[#0e0e0e] lg:hidden dark:border-white/15 dark:bg-white/[0.06] dark:text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Glass Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl border border-white/50 bg-white/65 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-2xl backdrop-saturate-150 lg:hidden dark:border-white/15 dark:bg-[#111214]/70 dark:shadow-[0_20px_56px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14)]"
          >
            <div className="flex flex-col gap-1">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="rounded-2xl px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#0e0e0e] transition-colors hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/10"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenContact?.()
                }}
                className="mt-2 w-full rounded-full bg-[#0e0e0e] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white dark:bg-white dark:text-[#0b0c0e]"
              >
                {t('nav.hireMe')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
