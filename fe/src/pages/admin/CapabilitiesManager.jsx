import { useEffect, useState } from 'react'
import { Edit3, Plus, Trash2, X } from 'lucide-react'
import { adminCreate, adminDelete, adminList, adminUpdate } from '../../api/adminApi'
import StatusBanner from '../../components/admin/StatusBanner'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import SaveConfirmDialog from '../../components/admin/SaveConfirmDialog'
import { useLanguage } from '../../context/LanguageContext'

const EMPTY = {
  number_label: '01',
  title: '',
  description: '',
  icon_name: 'code',
  skills_text: '',
  is_active: true,
  sort_order: 0,
}

export default function CapabilitiesManager() {
  const { t } = useLanguage()
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false)
  const [missingFields, setMissingFields] = useState([])

  const load = () => adminList('capabilities').then((res) => setItems(res.data || []))
  useEffect(() => {
    load()
  }, [])

  const openNew = () => {
    setEditing('new')
    setForm({ ...EMPTY, number_label: String(items.length + 1).padStart(2, '0'), sort_order: items.length + 1 })
  }

  const openEdit = (item) => {
    setEditing(item.id)
    setForm({
      number_label: item.number_label || '',
      title: item.title || '',
      description: item.description || '',
      icon_name: item.icon_name || 'code',
      skills_text: Array.isArray(item.skills) ? item.skills.join(', ') : '',
      is_active: Boolean(item.is_active),
      sort_order: item.sort_order ?? 0,
    })
  }

  const doSave = async () => {
    setSaveConfirmOpen(false)
    const payload = {
      number_label: form.number_label,
      title: form.title,
      description: form.description,
      icon_name: form.icon_name,
      skills: form.skills_text.split(',').map((s) => s.trim()).filter(Boolean),
      is_active: form.is_active,
      sort_order: Number(form.sort_order),
    }
    try {
      if (editing === 'new') await adminCreate('capabilities', payload)
      else await adminUpdate('capabilities', editing, payload)
      setEditing(null)
      setStatus({ type: 'success', text: 'Capability berhasil disimpan!' })
      load()
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menyimpan.' })
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    const missing = []
    if (!form.title.trim()) missing.push('Judul')
    if (!form.description.trim()) missing.push('Deskripsi')
    if (!form.skills_text.trim()) missing.push('Skills')
    if (missing.length > 0) {
      setMissingFields(missing)
      setSaveConfirmOpen(true)
      return
    }
    doSave()
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminDelete('capabilities', deleteTarget.id)
      setDeleteTarget(null)
      load()
    } finally {
      setDeleting(false)
    }
  }

  const inputCls =
    'w-full rounded-xl border border-black/12 bg-[#f5f6f7] px-3 py-2 text-sm outline-none focus:border-black/40 dark:border-white/12 dark:bg-[#0e1013] dark:focus:border-white/40'

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.capabilities.title')}</h1>
          <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
            {t('admin.capabilities.subtitle')}
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white dark:bg-white dark:text-[#0b0c0e]"
        >
          <Plus className="h-4 w-4" /> {t('admin.add')}
        </button>
      </div>

      <StatusBanner status={status} />

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="font-mono-label text-xs text-[#767b82]">{item.number_label}</span>
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-1 max-w-2xl text-sm text-[#5c6168] dark:text-zinc-400">{item.description}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => openEdit(item)} className="rounded-xl border border-black/12 px-3 py-1.5 text-xs font-medium dark:border-white/12">
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button type="button" onClick={() => setDeleteTarget(item)} className="rounded-xl border border-red-500/20 px-3 py-1.5 text-xs text-red-500">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {(item.skills || []).map((sk, i) => (
                <span key={i} className="rounded-full bg-black/[0.05] px-3 py-1 text-xs dark:bg-white/10">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {editing !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSave} className="w-full max-w-lg space-y-4 rounded-3xl bg-white p-6 shadow-2xl dark:bg-[#141518]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">{editing === 'new' ? 'Tambah Capability' : 'Edit Capability'}</h2>
              <button type="button" onClick={() => setEditing(null)}><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <input placeholder="01" className={inputCls} value={form.number_label} onChange={(e) => setForm({ ...form, number_label: e.target.value })} />
              <select className={`${inputCls} col-span-2`} value={form.icon_name} onChange={(e) => setForm({ ...form, icon_name: e.target.value })}>
                <option value="code">Code</option>
                <option value="briefcase">Briefcase</option>
                <option value="palette">Palette</option>
                <option value="shield">Shield / QA</option>
                <option value="sparkles">Sparkles</option>
                <option value="database">Database</option>
                <option value="layout">Layout</option>
              </select>
            </div>
            <input placeholder="Judul Capability" className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <textarea rows={3} placeholder="Deskripsi" className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <textarea rows={2} placeholder="Skills (pisahkan dengan koma)" className={inputCls} value={form.skills_text} onChange={(e) => setForm({ ...form, skills_text: e.target.value })} />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-full border border-black/15 px-5 py-2 text-xs dark:border-white/20">Batal</button>
              <button type="submit" className="rounded-full bg-[#0e0e0e] px-5 py-2 text-xs font-semibold text-white dark:bg-white dark:text-[#0b0c0e]">Simpan</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Capability?"
        message={deleteTarget ? `Yakin ingin menghapus "${deleteTarget.title}"?` : ''}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />

      <SaveConfirmDialog
        open={saveConfirmOpen}
        missingFields={missingFields}
        onCancel={() => setSaveConfirmOpen(false)}
        onConfirm={doSave}
      />
    </div>
  )
}
