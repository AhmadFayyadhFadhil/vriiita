import { useEffect, useState } from 'react'
import { Edit3, Plus, Star, Trash2, X } from 'lucide-react'
import { adminCreate, adminDelete, adminList, adminUpdate } from '../../api/adminApi'
import ImageUploader from '../../components/admin/ImageUploader'
import StatusBanner from '../../components/admin/StatusBanner'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import SaveConfirmDialog from '../../components/admin/SaveConfirmDialog'
import { useLanguage } from '../../context/LanguageContext'

const EMPTY = {
  title: '',
  category: 'technical',
  summary: '',
  description: '',
  framework_badge: '',
  tech_icons_text: '',
  live_url: '',
  repo_url: '',
  is_featured: false,
  is_active: true,
  sort_order: 0,
}

export default function ProjectsManager() {
  const { t } = useLanguage()
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [thumbFile, setThumbFile] = useState(null)
  const [thumbUrl, setThumbUrl] = useState('')
  const [status, setStatus] = useState(null)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false)
  const [missingFields, setMissingFields] = useState([])

  const load = () => adminList('projects').then((res) => setItems(res.data || []))
  useEffect(() => {
    load()
  }, [])

  const openNew = () => {
    setEditing('new')
    setForm({ ...EMPTY, sort_order: items.length + 1 })
    setThumbFile(null)
    setThumbUrl('')
  }

  const openEdit = (item) => {
    setEditing(item.id)
    setForm({
      title: item.title || '',
      category: item.category || 'technical',
      summary: item.summary || '',
      description: item.description || '',
      framework_badge: item.framework_badge || '',
      tech_icons_text: Array.isArray(item.tech_icons) ? item.tech_icons.join(', ') : '',
      live_url: item.live_url || '',
      repo_url: item.repo_url || '',
      is_featured: Boolean(item.is_featured),
      is_active: Boolean(item.is_active),
      sort_order: item.sort_order ?? 0,
    })
    setThumbFile(null)
    setThumbUrl(item.thumbnail_url || '')
  }

  const doSave = async () => {
    setSaveConfirmOpen(false)
    setSaving(true)
    setStatus(null)
    try {
      const fd = new FormData()
      fd.append('title', form.title)
      fd.append('category', form.category)
      fd.append('summary', form.summary)
      fd.append('description', form.description)
      fd.append('framework_badge', form.framework_badge)
      fd.append(
        'tech_icons',
        JSON.stringify(
          form.tech_icons_text
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        )
      )
      fd.append('live_url', form.live_url)
      fd.append('repo_url', form.repo_url)
      fd.append('is_featured', form.is_featured ? '1' : '0')
      fd.append('is_active', form.is_active ? '1' : '0')
      fd.append('sort_order', String(form.sort_order))
      if (thumbFile) fd.append('thumbnail', thumbFile)

      if (editing === 'new') {
        await adminCreate('projects', fd, true)
        setStatus({ type: 'success', text: 'Project baru berhasil ditambahkan!' })
      } else {
        await adminUpdate('projects', editing, fd, true)
        setStatus({ type: 'success', text: 'Project berhasil diperbarui!' })
      }
      setEditing(null)
      load()
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menyimpan project.' })
    } finally {
      setSaving(false)
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    const missing = []
    if (!form.title.trim()) missing.push('Judul')
    if (!form.summary.trim()) missing.push('Ringkasan')
    if (!thumbFile && !thumbUrl) missing.push('Thumbnail')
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
      await adminDelete('projects', deleteTarget.id)
      setStatus({ type: 'success', text: `Project "${deleteTarget.title}" berhasil dihapus.` })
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
          <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.projects.title')}</h1>
          <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
            {t('admin.projects.subtitle')}
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white dark:bg-white dark:text-[#0b0c0e]"
        >
          <Plus className="h-4 w-4" /> {t('admin.projects.addBtn')}
        </button>
      </div>

      <StatusBanner status={status} />

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white dark:border-white/10 dark:bg-[#141518]"
          >
            {item.thumbnail_url && (
              <img src={item.thumbnail_url} alt={item.title} className="aspect-[16/9] w-full object-cover" />
            )}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-black/[0.06] px-2.5 py-0.5 font-mono-label text-[10px] uppercase dark:bg-white/10">
                  {item.category}
                </span>
                <div className="flex items-center gap-1.5">
                  {item.is_featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-300">
                      <Star className="h-3 w-3 fill-current" /> Featured
                    </span>
                  )}
                  {!item.is_active && (
                    <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-[10px] text-red-600 dark:text-red-300">
                      Hidden
                    </span>
                  )}
                </div>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold">{item.title}</h3>
              <p className="mt-1 line-clamp-2 flex-1 text-xs text-[#5c6168] dark:text-zinc-400">
                {item.summary}
              </p>
              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-black/12 px-3 py-1.5 text-xs font-medium hover:bg-black/5 dark:border-white/12 dark:hover:bg-white/5"
                >
                  <Edit3 className="h-3.5 w-3.5" /> {t('admin.edit')}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" /> {t('admin.delete')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Editor Modal */}
      {editing !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="max-h-[92vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#141518]"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">
                {editing === 'new' ? 'Tambah Project' : 'Edit Project'}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="rounded-lg p-1 hover:bg-black/5 dark:hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>

            <ImageUploader label={t('admin.projects.thumbnail')} currentUrl={thumbUrl} onFileSelect={setThumbFile} />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[#5c6168] dark:text-zinc-400">{t('admin.projects.modalTitle')}</label>
                <input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[#5c6168] dark:text-zinc-400">{t('admin.projects.category')}</label>
                <select className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option value="technical">Technical</option>
                  <option value="digital">Digital</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#5c6168] dark:text-zinc-400">{t('admin.projects.summary')}</label>
              <textarea rows={2} className={inputCls} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#5c6168] dark:text-zinc-400">{t('admin.projects.description')}</label>
              <textarea rows={3} className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[#5c6168] dark:text-zinc-400">{t('admin.projects.framework')}</label>
                <input className={inputCls} placeholder="LARAVEL / REACT" value={form.framework_badge} onChange={(e) => setForm({ ...form, framework_badge: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[#5c6168] dark:text-zinc-400">{t('admin.projects.techTags')}</label>
                <input className={inputCls} placeholder="React, Laravel, MySQL" value={form.tech_icons_text} onChange={(e) => setForm({ ...form, tech_icons_text: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[#5c6168] dark:text-zinc-400">Live URL</label>
                <input className={inputCls} value={form.live_url} onChange={(e) => setForm({ ...form, live_url: e.target.value })} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-[#5c6168] dark:text-zinc-400">Repo URL</label>
                <input className={inputCls} value={form.repo_url} onChange={(e) => setForm({ ...form, repo_url: e.target.value })} />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} />
                {t('admin.projects.featured')}
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
                {t('admin.active')}
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#5c6168] dark:text-zinc-400">{t('admin.order')}:</span>
                <input type="number" className={`${inputCls} w-20`} value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-full border border-black/15 px-5 py-2.5 text-xs font-semibold dark:border-white/20">
                {t('admin.cancel')}
              </button>
              <button type="submit" disabled={saving} className="rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold text-white dark:bg-white dark:text-[#0b0c0e]">
                {saving ? t('admin.saving') : t('admin.save')}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Project?"
        message={deleteTarget ? `Yakin ingin menghapus project "${deleteTarget.title}"?` : ''}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />

      <SaveConfirmDialog
        open={saveConfirmOpen}
        missingFields={missingFields}
        loading={saving}
        onCancel={() => setSaveConfirmOpen(false)}
        onConfirm={doSave}
      />
    </div>
  )
}
