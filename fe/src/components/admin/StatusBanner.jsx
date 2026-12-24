import { CheckCircle2, AlertCircle } from 'lucide-react'

export default function StatusBanner({ status }) {
  if (!status?.text) return null
  const isSuccess = status.type === 'success'
  return (
    <div
      className={`mb-5 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm ${
        isSuccess
          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
          : 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300'
      }`}
    >
      {isSuccess ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
      <span>{status.text}</span>
    </div>
  )
}
