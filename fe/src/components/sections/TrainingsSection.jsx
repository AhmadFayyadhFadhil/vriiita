import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Calendar, ExternalLink, GraduationCap, X } from 'lucide-react'
import ContourBg from '../common/ContourBg'
import { useLanguage } from '../../context/LanguageContext'

export default function TrainingsSection({ section, trainings = [] }) {
  const { tx } = useLanguage()
  const [selectedTraining, setSelectedTraining] = useState(null)
  return (
    <section
      id="trainings"
      className="relative overflow-hidden bg-[#f5f9ff] py-24 transition-colors duration-300 md:py-32 dark:bg-[#0a101d]"
    >
      <ContourBg className="opacity-55" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#5c6168] dark:text-zinc-400">
          {tx(section?.eyebrow, 'trainings.eyebrow')}
        </p>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] text-[#0e0e0e] md:text-5xl dark:text-white">
          {tx(section?.title, 'trainings.title')}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5c6168] dark:text-zinc-400">
          {tx(section?.subtitle, 'trainings.subtitle')}
        </p>

        <div className="mt-14 space-y-12 md:space-y-16">
          {trainings.map((item, idx) => {
            const reverse = idx % 2 === 1
            const certLink = item.certificate_file_url || item.certificate_url

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 md:grid-cols-12"
              >
                {/* Image Side */}
                <div className={`md:col-span-6 ${reverse ? 'md:order-2' : 'md:order-1'}`}>
                  <div className="group overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm dark:border-white/10 dark:bg-[#141518]">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-black/[0.04] to-black/[0.09] dark:from-white/[0.04] dark:to-white/[0.09]">
                        <GraduationCap className="h-9 w-9 text-[#767b82] dark:text-zinc-500" />
                        <span className="mt-2 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#767b82] dark:text-zinc-500">
                          Workshop Image
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Text Side */}
                <div className={`md:col-span-6 ${reverse ? 'md:order-1 md:pr-6' : 'md:order-2 md:pl-6'}`}>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#5c6168] dark:text-zinc-400">
                    {item.date_label && (
                      <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px]">
                        <Calendar className="h-3.5 w-3.5" />
                        {tx(item.date_label)}
                      </span>
                    )}
                    {item.organizer && (
                      <span className="text-[#767b82] dark:text-zinc-500">• {tx(item.organizer)}</span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0e0e0e] md:text-3xl dark:text-white">
                    {tx(item.title)}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5c6168] dark:text-zinc-400">
                    {tx(item.description)}
                  </p>

                  {item.badge_label && (
                    certLink ? (
                      <button
                        type="button"
                        onClick={() => setSelectedTraining(item)}
                        className="group mt-5 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 font-mono-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0e0e0e] transition-all hover:bg-[#0e0e0e] hover:text-white dark:border-white/20 dark:bg-[#141518] dark:text-white dark:hover:bg-white dark:hover:text-[#0b0c0e]"
                      >
                        {tx(item.badge_label)}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </button>
                    ) : (
                      <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 font-mono-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0e0e0e] dark:border-white/15 dark:bg-[#141518] dark:text-zinc-300">
                        {tx(item.badge_label)}
                      </span>
                    )
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Inline Certificate Preview Modal */}
      <AnimatePresence>
        {selectedTraining && (() => {
          const certUrl = selectedTraining.certificate_file_url || selectedTraining.certificate_url
          const isPdf = certUrl && /\.pdf(\?|$)/i.test(certUrl)
          const isImage = certUrl && /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(certUrl)

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTraining(null)}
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
                      {tx(selectedTraining.date_label)}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#0e0e0e] dark:text-white">
                      {tx(selectedTraining.title)}
                    </h3>
                    <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
                      {tx(selectedTraining.organizer)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTraining(null)}
                    aria-label="Close"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#5c6168] hover:bg-black/5 dark:border-white/15 dark:text-zinc-400 dark:hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {certUrl && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-black/10 bg-[#f5f6f7] dark:border-white/12 dark:bg-[#0e1013]">
                    {isImage && (
                      <img src={certUrl} alt={selectedTraining.title} className="max-h-[56vh] w-full object-contain" />
                    )}
                    {isPdf && (
                      <iframe src={certUrl} title={selectedTraining.title} className="h-[56vh] w-full border-0" />
                    )}
                    {!isImage && !isPdf && (
                      <div className="p-5 text-center">
                        <a
                          href={certUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white dark:bg-white dark:text-[#0b0c0e]"
                        >
                          {tx(selectedTraining.badge_label)}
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
