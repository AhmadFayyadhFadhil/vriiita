import { AnimatePresence, motion } from 'framer-motion'
import { Code2, ExternalLink, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export default function ProjectDetailModal({ project, onClose }) {
  const { t } = useLanguage()
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-black/10 bg-white shadow-2xl dark:border-white/15 dark:bg-[#141518]"
          >
            {project.thumbnail_url && (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/10">
                <img
                  src={project.thumbnail_url}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full border border-black/10 bg-[#f2f3f5] px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#5c6168] dark:border-white/12 dark:bg-[#1d2027] dark:text-zinc-300">
                    {project.framework_badge || project.category}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#0e0e0e] md:text-3xl dark:text-white">
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#5c6168] hover:text-[#0e0e0e] dark:border-white/15 dark:text-zinc-400 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#5c6168] dark:text-zinc-300">
                {project.description || project.summary}
              </p>

              {Array.isArray(project.tech_icons) && project.tech_icons.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech_icons.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-black/10 px-3 py-1 text-[11px] font-medium text-[#0e0e0e] dark:border-white/10 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-[#0b0c0e]"
                  >
                    {t('project.livePreview')}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.repo_url && (
                  <a
                    href={project.repo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0e] transition-colors hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    {t('project.sourceCode')}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
