import { useState } from 'react'
import { Save } from 'lucide-react'
import { updateAdminAccount } from '../../api/adminApi'
import { useAuth } from '../../context/AuthContext'
import StatusBanner from '../../components/admin/StatusBanner'
import { useLanguage } from '../../context/LanguageContext'

export default function AccountSettings() {
  const { t } = useLanguage()
  const { user, setUser } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    password_confirmation: '',
  })
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setStatus(null)
    try {
      const payload = { name: form.name, email: form.email }
      if (form.password) {
        payload.password = form.password
        payload.password_confirmation = form.password_confirmation
      }
      const res = await updateAdminAccount(payload)
      setUser(res.user)
      setForm((f) => ({ ...f, password: '', password_confirmation: '' }))
      setStatus({ type: 'success', text: 'Akun admin berhasil diperbarui!' })
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal memperbarui akun.' })
    } finally {
      setSaving(false)
    }
  }

  const inputCls =
    'w-full rounded-xl border border-black/12 bg-[#f5f6f7] px-3.5 py-2.5 text-sm outline-none focus:border-black/40 dark:border-white/12 dark:bg-[#0e1013] dark:focus:border-white/40'

  return (
    <form onSubmit={handleSubmit} className="max-w-xl">
      <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.account.title')}</h1>
      <p className="mt-1 mb-6 text-sm text-[#5c6168] dark:text-zinc-400">
        {t('admin.account.subtitle')}
      </p>

      <StatusBanner status={status} />

      <div className="space-y-4 rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">{t('admin.account.name')}</label>
          <input required className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">{t('admin.account.email')}</label>
          <input required type="email" className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <hr className="border-black/10 dark:border-white/10" />
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">{t('admin.account.newPass')}</label>
          <input type="password" className={inputCls} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder={t('admin.account.newPassHint')} />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">{t('admin.account.confirmPass')}</label>
          <input type="password" className={inputCls} value={form.password_confirmation} onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })} />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:opacity-85 disabled:opacity-50 dark:bg-white dark:text-[#0b0c0e]"
        >
          <Save className="h-4 w-4" />
          {saving ? t('admin.saving') : t('admin.saveChanges')}
        </button>
      </div>
    </form>
  )
}
