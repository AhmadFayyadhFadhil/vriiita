import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Trash2, X } from 'lucide-react'

export default function ConfirmDialog({
  open,
  title = 'Hapus Item?',
  message = 'Tindakan ini tidak bisa dibatalkan. Yakin ingin menghapus?',
  confirmLabel = 'Ya, Hapus',
  cancelLabel = 'Batal',
  loading = false,
  onConfirm,
  onCancel,
}) {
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
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-[0_28px_70px_rgba(0,0,0,0.28)] dark:border-white/15 dark:bg-[#141518] dark:shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
          >
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[#767b82] transition-colors hover:bg-black/5 hover:text-[#0e0e0e] dark:text-zinc-500 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400">
              <Trash2 className="h-5 w-5" />
            </div>

            <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#0e0e0e] dark:text-white">
              {title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5c6168] dark:text-zinc-400">
              {message}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                disabled={loading}
                className="rounded-full border border-black/12 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0e0e0e] transition-colors hover:bg-black/5 disabled:opacity-50 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/10"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className="rounded-full bg-red-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:bg-red-700 disabled:opacity-50"
              >
                {loading ? 'Menghapus...' : confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
