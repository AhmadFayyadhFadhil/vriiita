import { useEffect, useState } from 'react'
import { Check, Mail, Trash2 } from 'lucide-react'
import { adminDelete, adminList, markMessageRead } from '../../api/adminApi'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import { useLanguage } from '../../context/LanguageContext'

export default function MessagesInbox() {
  const { t } = useLanguage()
  const [messages, setMessages] = useState([])
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const load = () => adminList('messages').then((res) => setMessages(res.data || []))
  useEffect(() => {
    load()
  }, [])

  const toggleRead = async (msg) => {
    await markMessageRead(msg.id, !msg.is_read)
    load()
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminDelete('messages', deleteTarget.id)
      setDeleteTarget(null)
      load()
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.messages.title')}</h1>
      <p className="mt-1 mb-6 text-sm text-[#5c6168] dark:text-zinc-400">
        {t('admin.messages.subtitle')}
      </p>

      <div className="space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-3xl border p-6 transition-colors ${
              msg.is_read
                ? 'border-black/10 bg-white dark:border-white/10 dark:bg-[#141518]'
                : 'border-black/25 bg-white shadow-sm dark:border-white/30 dark:bg-[#181b22]'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#5c6168]" />
                  <span className="font-display text-base font-bold">{msg.full_name}</span>
                  {!msg.is_read && (
                    <span className="rounded-full bg-[#0e0e0e] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-white dark:bg-white dark:text-[#0b0c0e]">
                      {t('admin.messages.new')}
                    </span>
                  )}
                </div>
                <a href={`mailto:${msg.email}`} className="mt-0.5 block text-xs text-[#5c6168] underline dark:text-zinc-400">
                  {msg.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleRead(msg)}
                  className="inline-flex items-center gap-1 rounded-xl border border-black/12 px-3 py-1.5 text-xs font-medium dark:border-white/12"
                >
                  <Check className="h-3.5 w-3.5" />
                  {msg.is_read ? t('admin.messages.markUnread') : t('admin.messages.markRead')}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(msg)}
                  className="rounded-xl border border-red-500/20 p-1.5 text-red-500 hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#3a3e44] dark:text-zinc-300">
              {msg.message}
            </p>
            <p className="mt-3 font-mono-label text-[10px] text-[#767b82] dark:text-zinc-500">
              {new Date(msg.created_at).toLocaleString('id-ID')}
            </p>
          </div>
        ))}
        {messages.length === 0 && (
          <div className="rounded-3xl border border-dashed border-black/15 p-12 text-center text-sm text-[#5c6168] dark:border-white/15 dark:text-zinc-400">
            {t('admin.messages.empty')}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Pesan?"
        message={deleteTarget ? `Yakin ingin menghapus pesan dari "${deleteTarget.full_name}"?` : ''}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
