import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Award, ExternalLink, Medal, Trophy, X } from 'lucide-react'
import TypewriterHeading from '../common/TypewriterHeading'
import { useLanguage } from '../../context/LanguageContext'

const ICON_MAP = {
  trophy: Trophy,
  award: Award,
  medal: Medal,
}

export default function AwardsSection({ section, awards = [], photos = [] }) {
  const { t, tx } = useLanguage()
  const [selectedAward, setSelectedAward] = useState(null)

  return (
    <section
      id="awards"
      className="relative bg-[#eef4fc] py-24 transition-colors duration-300 md:py-32 dark:bg-[#070b14]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#5c6168] dark:text-zinc-400">
          {tx(section?.eyebrow, 'awards.eyebrow')}
        </p>
        <TypewriterHeading
          text={tx(section?.title, 'awards.title')}
          className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] text-[#0e0e0e] md:text-5xl dark:text-white"
        />
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5c6168] dark:text-zinc-400">
          {tx(section?.subtitle, 'awards.subtitle')}
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Bento Collage of Award Photos */}
          <div className="grid grid-cols-3 gap-3 lg:col-span-7">
            {(photos.length > 0 ? photos : Array.from({ length: 6 })).slice(0, 6).map((photo, idx) => {
              const spanClass =
                idx === 0
                  ? 'col-span-2 row-span-2 aspect-[4/3]'
                  : idx === 3
                  ? 'col-span-2 aspect-[16/9]'
                  : 'aspect-square'
              return (
                <motion.div
                  key={photo?.id || idx}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.05, duration: 0.45 }}
                  className={`group relative overflow-hidden rounded-2xl border border-black/10 bg-white dark:border-white/10 dark:bg-[#141518] ${spanClass}`}
                >
                  {photo?.image_url ? (
                    <>
                      <img
                        src={photo.image_url}
                        alt={photo.caption || `Award photo ${idx + 1}`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {photo.caption && (
                        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/75 to-transparent p-3 text-xs text-white transition-transform duration-300 group-hover:translate-y-0">
                          {photo.caption}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-black/[0.04] to-black/[0.08] p-4 text-center dark:from-white/[0.04] dark:to-white/[0.09]">
                      <Trophy className="h-5 w-5 text-[#767b82] dark:text-zinc-500" />
                      <span className="mt-1.5 font-mono-label text-[9px] uppercase tracking-[0.18em] text-[#767b82] dark:text-zinc-500">
                        Photo {idx + 1}
                      </span>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Right: Clickable Award List Cards */}
          <div className="flex flex-col justify-center gap-4 lg:col-span-5">
            {awards.map((award, idx) => {
              const Icon = ICON_MAP[award.icon_name] || Trophy
              return (
                <motion.button
                  key={award.id}
                  type="button"
                  onClick={() => setSelectedAward(award)}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  whileHover={{ x: 4 }}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-blue-900/10 bg-white p-5 text-left shadow-sm transition-all hover:border-[#1d63dc]/35 hover:shadow-[0_8px_24px_rgba(29,99,220,0.12)] dark:border-sky-400/15 dark:bg-[#0e1627] dark:hover:border-sky-400/35 dark:hover:bg-[#131e33]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#f5f6f7] text-[#0e0e0e] dark:border-white/12 dark:bg-[#1a1c22] dark:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0e0e0e] dark:text-white">
                        {tx(award.title)}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#5c6168] dark:text-zinc-400">
                        {tx(award.issuer)}{award.year ? ` • ${award.year}` : ''}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5c6168] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0e0e0e] dark:text-zinc-500 dark:group-hover:text-white" />
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Award Detail Modal with Inline Certificate Preview */}
      <AnimatePresence>
        {selectedAward && (() => {
          const certUrl = selectedAward.certificate_file_url || selectedAward.certificate_url
          const isPdf = certUrl && /\.pdf(\?|$)/i.test(certUrl)
          const isImage = certUrl && /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(certUrl)

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAward(null)}
              className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#141518]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#767b82] dark:text-zinc-400">
                      {selectedAward.year || 'Recognition'}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#0e0e0e] dark:text-white">
                      {tx(selectedAward.title)}
                    </h3>
                    <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
                      {tx(selectedAward.issuer)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedAward(null)}
                    aria-label="Close"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#5c6168] transition-colors hover:bg-black/5 hover:text-[#0e0e0e] dark:border-white/15 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {selectedAward.description && (
                  <p className="mt-4 text-sm leading-relaxed text-[#5c6168] dark:text-zinc-300">
                    {tx(selectedAward.description)}
                  </p>
                )}

                {certUrl && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-black/10 bg-[#f5f6f7] dark:border-white/12 dark:bg-[#0e1013]">
                    {isImage && (
                      <img
                        src={certUrl}
                        alt={selectedAward.title}
                        className="max-h-[52vh] w-full object-contain"
                      />
                    )}
                    {isPdf && (
                      <iframe
                        src={certUrl}
                        title={selectedAward.title}
                        className="h-[52vh] w-full border-0"
                      />
                    )}
                    {!isImage && !isPdf && (
                      <div className="p-5 text-center">
                        <a
                          href={certUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-[#0b0c0e]"
                        >
                          {t('awards.viewCert')}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )
        })()}
      </AnimatePresence>
    </section>
  )
}
