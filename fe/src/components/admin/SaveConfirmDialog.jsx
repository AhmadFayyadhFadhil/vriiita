import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export default function SaveConfirmDialog({
  open,
  missingFields = [],
  loading = false,
  onConfirm,
  onCancel,
}) {
  const { lang } = useLanguage()
  const isId = lang === 'id'

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape' && !loading) onCancel?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, loading, onCancel])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => !loading && onCancel?.()}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-blue-900/10 bg-white p-6 shadow-[0_28px_70px_rgba(0,0,0,0.28)] dark:border-sky-400/20 dark:bg-[#0e1627] dark:shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
          >
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[#6b7f9c] transition-colors hover:bg-blue-500/10 hover:text-[#0b162c] dark:text-[#93a8c7] dark:hover:bg-white/10 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/25 bg-[#1d63dc]/10 text-[#1d63dc] dark:bg-[#2563eb]/20 dark:text-[#60a5fa]">
              <AlertCircle className="h-5 w-5" />
            </div>

            <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#0b162c] dark:text-white">
              {isId ? 'Apakah data sudah sesuai?' : 'Does everything look right?'}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4a5d7a] dark:text-[#93a8c7]">
              {isId
                ? 'Beberapa kolom berikut masih kosong. Kamu tetap bisa menyimpannya sekarang atau melengkapinya dulu.'
                : 'Some fields below are still empty. You can still save now or fill them in first.'}
            </p>

            {missingFields.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {missingFields.map((field, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-blue-900/10 bg-[#eef4fc] px-3 py-1 text-[11px] font-medium text-[#1d63dc] dark:border-sky-400/20 dark:bg-[#0a101d] dark:text-[#7dd3fc]"
                  >
                    {field}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                disabled={loading}
                className="rounded-full border border-blue-900/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0b162c] transition-colors hover:bg-blue-500/8 disabled:opacity-50 dark:border-sky-400/20 dark:text-[#f0f6ff] dark:hover:bg-white/10"
              >
                {isId ? 'Lengkapi Dulu' : 'Edit First'}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1d63dc] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_6px_18px_rgba(29,99,220,0.32)] transition-all hover:bg-[#1552be] disabled:opacity-50"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {loading
                  ? isId
                    ? 'Menyimpan...'
                    : 'Saving...'
                  : isId
                  ? 'Tetap Simpan'
                  : 'Save Anyway'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
