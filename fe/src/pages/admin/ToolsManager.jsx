import { useEffect, useState } from 'react'
import {
  Code2,
  Database,
  Edit3,
  Globe,
  Layers,
  Layout,
  Palette,
  PenTool,
  Plus,
  Sparkles,
  Terminal,
  Trash2,
  X,
} from 'lucide-react'
import { adminCreate, adminDelete, adminList, adminUpdate } from '../../api/adminApi'
import ImageUploader from '../../components/admin/ImageUploader'
import StatusBanner from '../../components/admin/StatusBanner'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import SaveConfirmDialog from '../../components/admin/SaveConfirmDialog'
import { useLanguage } from '../../context/LanguageContext'

const ICON_OPTIONS = [
  { key: 'code', label: 'Code', Icon: Code2 },
  { key: 'palette', label: 'Design / Palette', Icon: Palette },
  { key: 'pen', label: 'Pen Tool', Icon: PenTool },
  { key: 'database', label: 'Database', Icon: Database },
  { key: 'globe', label: 'Globe / Web', Icon: Globe },
  { key: 'layout', label: 'Layout', Icon: Layout },
  { key: 'layers', label: 'Layers', Icon: Layers },
  { key: 'sparkles', label: 'AI / Sparkles', Icon: Sparkles },
  { key: 'terminal', label: 'Terminal', Icon: Terminal },
]

const ICON_MAP = Object.fromEntries(ICON_OPTIONS.map((o) => [o.key, o.Icon]))

export default function ToolsManager() {
  const { t } = useLanguage()
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [iconKey, setIconKey] = useState('code')
  const [iconFile, setIconFile] = useState(null)
  const [uploaderKey, setUploaderKey] = useState(0)
  const [status, setStatus] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  // Edit modal state
  const [editing, setEditing] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', icon_key: 'code', sort_order: 0, remove_icon: false })
  const [editFile, setEditFile] = useState(null)
  const [savingEdit, setSavingEdit] = useState(false)
  const [saveConfirm, setSaveConfirm] = useState({ open: false, missing: [], mode: null })

  const load = () => adminList('tools').then((res) => setItems(res.data || []))
  useEffect(() => {
    load()
  }, [])

  const doAdd = async () => {
    setSaveConfirm({ open: false, missing: [], mode: null })
    const fd = new FormData()
    fd.append('name', name)
    fd.append('icon_key', iconKey)
    fd.append('is_active', '1')
    fd.append('sort_order', String(items.length + 1))
    if (iconFile) fd.append('icon_file', iconFile)
    try {
      await adminCreate('tools', fd, true)
      setName('')
      setIconFile(null)
      setUploaderKey((k) => k + 1)
      setStatus({ type: 'success', text: 'Tool berhasil ditambahkan!' })
      load()
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menambah tool.' })
    }
  }

  const handleAdd = (e) => {
    e.preventDefault()
    const missing = []
    if (!name.trim()) missing.push('Nama Tool')
    if (!iconFile) missing.push('Custom Icon')
    if (missing.length > 0) {
      setSaveConfirm({ open: true, missing, mode: 'add' })
      return
    }
    doAdd()
  }

  const openEdit = (tool) => {
    setEditing(tool)
    setEditForm({
      name: tool.name || '',
      icon_key: tool.icon_key || 'code',
      sort_order: tool.sort_order ?? 0,
      remove_icon: false,
    })
    setEditFile(null)
  }

  const handleSaveEdit = async (e) => {
    e.preventDefault()
    if (!editing) return
    setSavingEdit(true)
    setStatus(null)
    try {
      const fd = new FormData()
      fd.append('name', editForm.name)
      fd.append('icon_key', editForm.icon_key)
      fd.append('sort_order', String(editForm.sort_order))
      fd.append('remove_icon', editForm.remove_icon ? '1' : '0')
      if (editFile) fd.append('icon_file', editFile)
      await adminUpdate('tools', editing.id, fd, true)
      setEditing(null)
      setStatus({ type: 'success', text: `Tool "${editForm.name}" berhasil diperbarui!` })
      load()
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal memperbarui tool.' })
    } finally {
      setSavingEdit(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminDelete('tools', deleteTarget.id)
      setStatus({ type: 'success', text: `Tool "${deleteTarget.name}" berhasil dihapus.` })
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
      <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.tools.title')}</h1>
      <p className="mt-1 mb-6 text-sm text-[#5c6168] dark:text-zinc-400">
        {t('admin.tools.subtitle')}
      </p>

      <StatusBanner status={status} />

      <form
        onSubmit={handleAdd}
        className="mb-8 grid gap-5 rounded-3xl border border-black/10 bg-white p-6 md:grid-cols-12 dark:border-white/10 dark:bg-[#141518]"
      >
        <div className="space-y-3 md:col-span-8">
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
              {t('admin.tools.name')}
            </label>
            <input
              placeholder="Contoh: Figma, React, Canva"
              className={inputCls}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
              {t('admin.tools.fallback')}
            </label>
            <select className={inputCls} value={iconKey} onChange={(e) => setIconKey(e.target.value)}>
              {ICON_OPTIONS.map((o) => (
                <option key={o.key} value={o.key}>
                  Icon: {o.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-[11px] text-[#767b82] dark:text-zinc-500">
              {t('admin.tools.fallbackHint')}
            </p>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-[#0b0c0e]"
          >
            <Plus className="h-4 w-4" /> {t('admin.tools.addBtn')}
          </button>
        </div>
        <div className="md:col-span-4">
          <ImageUploader
            key={uploaderKey}
            label={t('admin.tools.customIcon')}
            onFileSelect={setIconFile}
            aspectClass="aspect-square max-h-48 mx-auto"
            hint="PNG/SVG/WEBP transparan disarankan"
          />
        </div>
      </form>

      {/* Tools Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {items.map((tool) => {
          const FallbackIcon = ICON_MAP[tool.icon_key] || Code2
          return (
            <div
              key={tool.id}
              className="group relative flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white p-3 text-center transition-colors hover:border-black/25 dark:border-white/10 dark:bg-[#141518] dark:hover:border-white/25"
            >
              <div className="absolute right-2 top-2 flex items-center gap-1 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => openEdit(tool)}
                  title="Edit"
                  className="rounded-lg bg-black/[0.06] p-1.5 text-[#0e0e0e] hover:bg-black/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(tool)}
                  title="Hapus"
                  className="rounded-lg bg-red-500/10 p-1.5 text-red-500 hover:bg-red-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {tool.icon_url ? (
                <img src={tool.icon_url} alt={tool.name} className="h-10 w-10 rounded-lg object-contain" />
              ) : (
                <FallbackIcon className="h-7 w-7 text-[#0e0e0e] dark:text-zinc-200" />
              )}
              <span className="line-clamp-1 text-xs font-medium">{tool.name}</span>
            </div>
          )
        })}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-md space-y-4 rounded-3xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#141518]"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Edit Tool</h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1 hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ImageUploader
              label={t('admin.tools.customIcon')}
              currentUrl={editForm.remove_icon ? '' : editing.icon_url}
              onFileSelect={(file) => {
                setEditFile(file)
                setEditForm((f) => ({ ...f, remove_icon: !file && Boolean(editing.icon_url) }))
              }}
              aspectClass="aspect-square max-h-40 mx-auto"
              hint="PNG/SVG/WEBP transparan disarankan"
            />

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-[#5c6168] dark:text-zinc-400">
                Nama Tool
              </label>
              <input
                className={inputCls}
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-[#5c6168] dark:text-zinc-400">
                  Ikon Bawaan (Cadangan)
                </label>
                <select
                  className={inputCls}
                  value={editForm.icon_key}
                  onChange={(e) => setEditForm({ ...editForm, icon_key: e.target.value })}
                >
                  {ICON_OPTIONS.map((o) => (
                    <option key={o.key} value={o.key}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-[#5c6168] dark:text-zinc-400">
                  Urutan
                </label>
                <input
                  type="number"
                  className={inputCls}
                  value={editForm.sort_order}
                  onChange={(e) => setEditForm({ ...editForm, sort_order: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full border border-black/15 px-5 py-2.5 text-xs font-semibold dark:border-white/20"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50 dark:bg-white dark:text-[#0b0c0e]"
              >
                {savingEdit ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Tool?"
        message={deleteTarget ? `Yakin ingin menghapus "${deleteTarget.name}" dari daftar tools?` : ''}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />

      <SaveConfirmDialog
        open={saveConfirm.open}
        missingFields={saveConfirm.missing}
        onCancel={() => setSaveConfirm({ open: false, missing: [], mode: null })}
        onConfirm={() => doAdd()}
      />
    </div>
  )
}
