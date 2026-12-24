import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Minus, MessageSquare, X } from 'lucide-react'
import { sendContactMessage } from '../../api/publicApi'
import { useLanguage } from '../../context/LanguageContext'

export default function ContactModal({ open, onClose }) {
  const { t } = useLanguage()
  const [minimized, setMinimized] = useState(false)
  const [form, setForm] = useState({ full_name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState({ type: null, text: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus({ type: null, text: '' })
    try {
      await sendContactMessage(form)
      setStatus({ type: 'success', text: t('modal.success') })
      setForm({ full_name: '', email: '', message: '' })
    } catch (err) {
      const msg = err.response?.data?.message || t('modal.error')
      setStatus({ type: 'error', text: msg })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 36, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className="fixed bottom-4 right-4 z-[60] w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-black/12 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.22)] dark:border-white/15 dark:bg-[#141518] dark:shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        >
          {/* Header Bar */}
          <div
            onClick={() => minimized && setMinimized(false)}
            className={`flex items-center justify-between border-b border-black/8 bg-[#f7f7f8] px-4 py-3 dark:border-white/10 dark:bg-[#191b20] ${
              minimized ? 'cursor-pointer border-b-0' : ''
            }`}
          >
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-[#0e0e0e] dark:text-white" />
              <span className="font-display text-sm font-semibold text-[#0e0e0e] dark:text-white">
                {t('modal.title')}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setMinimized((v) => !v)
                }}
                aria-label={minimized ? 'Expand' : 'Minimize'}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[#5c6168] transition-colors hover:bg-black/8 hover:text-[#0e0e0e] dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setMinimized(false)
                  setStatus({ type: null, text: '' })
                  onClose?.()
                }}
                aria-label="Close"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[#5c6168] transition-colors hover:bg-black/8 hover:text-[#0e0e0e] dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <AnimatePresence initial={false}>
            {!minimized && (
              <motion.form
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                className="space-y-3.5 p-4"
              >
                {status.type === 'success' && (
                  <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.text}</span>
                  </div>
                )}
                {status.type === 'error' && (
                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">
                    {status.text}
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5c6168] dark:text-zinc-400">
                    {t('modal.fullName')}
                  </label>
                  <input
                    required
                    type="text"
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    placeholder={t('modal.fullNamePlaceholder')}
                    className="w-full rounded-xl border border-black/10 bg-[#f5f6f7] px-3 py-2.5 text-sm text-[#0e0e0e] outline-none transition-colors focus:border-black/35 dark:border-white/10 dark:bg-[#0e1013] dark:text-white dark:focus:border-white/35"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5c6168] dark:text-zinc-400">
                    {t('modal.email')}
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t('modal.emailPlaceholder')}
                    className="w-full rounded-xl border border-black/10 bg-[#f5f6f7] px-3 py-2.5 text-sm text-[#0e0e0e] outline-none transition-colors focus:border-black/35 dark:border-white/10 dark:bg-[#0e1013] dark:text-white dark:focus:border-white/35"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5c6168] dark:text-zinc-400">
                    {t('modal.message')}
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t('modal.messagePlaceholder')}
                    className="w-full resize-none rounded-xl border border-black/10 bg-[#f5f6f7] px-3 py-2.5 text-sm text-[#0e0e0e] outline-none transition-colors focus:border-black/35 dark:border-white/10 dark:bg-[#0e1013] dark:text-white dark:focus:border-white/35"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0e0e0e] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-all hover:opacity-85 disabled:opacity-50 dark:bg-white dark:text-[#0b0c0e]"
                >
                  {submitting ? t('modal.sending') : t('modal.send')}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
