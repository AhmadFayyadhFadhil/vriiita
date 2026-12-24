import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, Download, GraduationCap, Sparkles } from 'lucide-react'
import ContourBg from '../common/ContourBg'
import { getResumeDownloadUrl } from '../../api/publicApi'
import { useLanguage } from '../../context/LanguageContext'

export default function AboutSection({ section, profile }) {
  const { t, tx } = useLanguage()
  const traits = Array.isArray(profile?.traits) && profile.traits.length > 0
    ? profile.traits
    : ['Problem Solver', 'User-Focused', 'Detail-Oriented', 'Creative Thinker']
  const stats = Array.isArray(profile?.stats) ? profile.stats : []
  const currently = Array.isArray(profile?.currently) ? profile.currently : []
  const education = Array.isArray(profile?.education) ? profile.education : []
  const [traitIdx, setTraitIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTraitIdx((i) => (i + 1) % traits.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [traits.length])

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#f5f9ff] py-24 transition-colors duration-300 md:py-32 dark:bg-[#0a101d]"
    >
      <ContourBg className="opacity-60" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#5c6168] dark:text-zinc-400">
          {tx(section?.eyebrow, 'about.eyebrow')}
        </p>
        <h2 className="mt-2 max-w-3xl font-display text-4xl font-bold tracking-[-0.03em] text-[#0e0e0e] md:text-5xl dark:text-white">
          {tx(section?.title, 'about.title')}
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left: Avatar + Name + Stats + Bio + Currently */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8"
          >
            <div className="flex flex-wrap items-center gap-4">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  className="h-16 w-16 rounded-full border border-black/15 object-cover dark:border-white/20"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-black/15 bg-white font-display text-xl font-bold text-[#0e0e0e] dark:border-white/20 dark:bg-[#191b20] dark:text-white">
                  {(profile?.full_name || profile?.display_name || 'V').charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#0e0e0e] dark:text-white">
                    {profile?.full_name || 'Nama Lengkap'}
                  </h3>
                  {profile?.is_verified_badge !== false && (
                    <BadgeCheck className="h-4.5 w-4.5 text-sky-500" />
                  )}
                </div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#767b82] dark:text-zinc-500">
                  {profile?.location || 'Indonesia'}
                </p>
              </div>
            </div>

            {/* Stats row */}
            {stats.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-4 border-y border-black/10 py-6 sm:grid-cols-3 dark:border-white/10">
                {stats.map((st, idx) => (
                  <div key={idx}>
                    <p className="font-display text-2xl font-bold text-[#0e0e0e] md:text-3xl dark:text-white">
                      {st.value}
                    </p>
                    <p className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#5c6168] dark:text-zinc-400">
                      {tx(st.label, 'about.eyebrow')}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <p className="mt-6 text-sm leading-relaxed text-[#5c6168] md:text-[15px] dark:text-zinc-300">
              {tx(profile?.bio)}
            </p>

            {profile?.resume_url && (
              <a
                href={getResumeDownloadUrl()}
                className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0e0e0e] underline decoration-black/25 underline-offset-4 transition-all hover:decoration-black dark:text-white dark:decoration-white/25 dark:hover:decoration-white"
              >
                <Download className="h-3.5 w-3.5" />
                {t('about.downloadResume')}
              </a>
            )}

            {/* Currently status strip */}
            {currently.length > 0 && (
              <div className="mt-10 rounded-2xl border border-blue-900/10 bg-white p-5 dark:border-sky-400/15 dark:bg-[#0e1627]">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#767b82] dark:text-zinc-500">
                  {t('about.currently')}
                </p>
                <div className="mt-3 grid gap-4 sm:grid-cols-3">
                  {currently.map((item, idx) => (
                    <div key={idx}>
                      <p className="text-xs font-semibold text-[#0e0e0e] dark:text-white">
                        {tx(item.title)}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5c6168] dark:text-zinc-400">
                        {tx(item.value)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education Flow Timeline */}
            {education.length > 0 && (
              <div className="mt-10 rounded-2xl border border-blue-900/10 bg-white p-6 dark:border-sky-400/15 dark:bg-[#0e1627]">
                <div className="mb-5 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[#0e0e0e] dark:text-white" />
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#767b82] dark:text-zinc-400">
                    {t('about.education')}
                  </p>
                </div>

                <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-[1.5px] before:bg-gradient-to-b before:from-[#1d63dc] before:via-[#60a5fa]/40 before:to-transparent">
                  {education.map((edu, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ delay: idx * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="group relative"
                    >
                      {/* Timeline Node Dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-6 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#1d63dc] bg-white transition-transform duration-300 group-hover:scale-125 dark:border-[#60a5fa] dark:bg-[#0e1627] ${
                          idx === 0 ? 'ring-4 ring-[#1d63dc]/20 dark:ring-[#60a5fa]/25' : ''
                        }`}
                      >
                        {idx === 0 && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#1d63dc] dark:bg-[#60a5fa]" />
                        )}
                      </span>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-[#0e0e0e] dark:text-white">
                          {edu.institution}
                        </h4>
                        {edu.period && (
                          <span className="rounded-full border border-black/10 bg-[#f2f3f5] px-2.5 py-0.5 font-mono-label text-[10px] text-[#5c6168] dark:border-white/12 dark:bg-[#1c1f26] dark:text-zinc-300">
                            {edu.period}
                          </span>
                        )}
                      </div>
                      {edu.degree && (
                        <p className="mt-0.5 text-xs font-medium text-[#3f444a] dark:text-zinc-300">
                          {edu.degree}
                        </p>
                      )}
                      {edu.note && (
                        <p className="mt-1 text-xs leading-relaxed text-[#767b82] dark:text-zinc-400">
                          {edu.note}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: Tilted Animated TRAIT Card */}
          <div className="flex items-center justify-center lg:col-span-4 lg:justify-end">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.03, y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={() => setTraitIdx((i) => (i + 1) % traits.length)}
              className="relative flex h-64 w-full max-w-[290px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-sky-300/30 bg-gradient-to-br from-[#0f3478] via-[#0c2047] to-[#081226] p-7 text-white shadow-[0_24px_56px_rgba(29,99,220,0.3)] rotate-3 dark:border-sky-400/25 dark:shadow-[0_28px_64px_rgba(29,99,220,0.28)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-zinc-400">
                  {t('about.trait')}
                </span>
                <Sparkles className="h-4 w-4 text-zinc-400" />
              </div>

              <div className="relative h-16 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={traitIdx}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-3xl font-bold leading-tight tracking-tight"
                  >
                    {tx(traits[traitIdx])}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between text-[10px] text-zinc-500">
                <span className="font-mono-label tracking-[0.18em]">
                  {String(traitIdx + 1).padStart(2, '0')} / {String(traits.length).padStart(2, '0')}
                </span>
                <span>{t('about.tapToCycle')}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
