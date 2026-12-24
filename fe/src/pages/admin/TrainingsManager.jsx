import { useEffect, useState } from 'react'
import { Edit3, Plus, Trash2, X } from 'lucide-react'
import { adminCreate, adminDelete, adminList, adminUpdate } from '../../api/adminApi'
import ImageUploader from '../../components/admin/ImageUploader'
import StatusBanner from '../../components/admin/StatusBanner'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import SaveConfirmDialog from '../../components/admin/SaveConfirmDialog'
import { useLanguage } from '../../context/LanguageContext'

const EMPTY = {
  title: '',
  organizer: '',
  date_label: '',
  description: '',
  badge_label: 'CERTIFICATE OF COMPLETION',
  certificate_url: '',
  is_active: true,
  sort_order: 0,
}

export default function TrainingsManager() {
  const { t } = useLanguage()
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [imgFile, setImgFile] = useState(null)
  const [imgUrl, setImgUrl] = useState('')
  const [certFile, setCertFile] = useState(null)
  const [status, setStatus] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false)
  const [missingFields, setMissingFields] = useState([])

  const load = () => adminList('trainings').then((res) => setItems(res.data || []))
  useEffect(() => {
    load()
  }, [])

  const doSave = async () => {
    setSaveConfirmOpen(false)
    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => fd.append(k, typeof v === 'boolean' ? (v ? '1' : '0') : v))
    if (imgFile) fd.append('image', imgFile)
    if (certFile) fd.append('certificate_file', certFile)
    try {
      if (editing === 'new') await adminCreate('trainings', fd, true)
      else await adminUpdate('trainings', editing, fd, true)
      setEditing(null)
      setImgFile(null)
      setCertFile(null)
      setStatus({ type: 'success', text: 'Data training berhasil disimpan!' })
      load()
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menyimpan training.' })
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    const missing = []
    if (!form.title.trim()) missing.push('Judul Training')
    if (!form.organizer.trim()) missing.push('Penyelenggara')
    if (!form.date_label.trim()) missing.push('Tanggal')
    if (missing.length > 0) {
      setMissingFields(missing)
      setSaveConfirmOpen(true)
      return
    }
    doSave()
  }

  const inputCls =
    'w-full rounded-xl border border-black/12 bg-[#f5f6f7] px-3 py-2 text-sm outline-none dark:border-white/12 dark:bg-[#0e1013]'

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.trainings.title')}</h1>
          <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
            {t('admin.trainings.subtitle')}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing('new')
            setForm({ ...EMPTY, sort_order: items.length + 1 })
            setImgUrl('')
            setImgFile(null)
            setCertFile(null)
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase text-white dark:bg-white dark:text-[#0b0c0e]"
        >
          <Plus className="h-4 w-4" /> {t('admin.trainings.addBtn')}
        </button>
      </div>

      <StatusBanner status={status} />

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col gap-4 rounded-3xl border border-black/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-[#141518]">
            <div className="flex items-center gap-4">
              {item.image_url && <img src={item.image_url} alt={item.title} className="h-16 w-24 shrink-0 rounded-xl object-cover" />}
              <div>
                <h3 className="font-display text-base font-bold">{item.title}</h3>
                <p className="text-xs text-[#5c6168] dark:text-zinc-400">{item.organizer} • {item.date_label}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditing(item.id)
                  setForm({
                    title: item.title || '',
                    organizer: item.organizer || '',
                    date_label: item.date_label || '',
                    description: item.description || '',
                    badge_label: item.badge_label || '',
                    certificate_url: item.certificate_url || '',
                    is_active: Boolean(item.is_active),
                    sort_order: item.sort_order ?? 0,
                  })
                  setImgUrl(item.image_url || '')
                  setImgFile(null)
                  setCertFile(null)
                }}
                className="rounded-xl border border-black/12 p-2 dark:border-white/12"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(item)}
                className="rounded-xl border border-red-500/20 p-2 text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSave} className="max-h-[92vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-[#141518]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">{editing === 'new' ? 'Tambah Training' : 'Edit Training'}</h2>
              <button type="button" onClick={() => setEditing(null)}><X className="h-5 w-5" /></button>
            </div>
            <ImageUploader label={t('admin.trainings.photo')} currentUrl={imgUrl} onFileSelect={setImgFile} />
            <input placeholder={t('admin.projects.modalTitle')} className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder={t('admin.trainings.organizer')} className={inputCls} value={form.organizer} onChange={(e) => setForm({ ...form, organizer: e.target.value })} />
              <input placeholder={t('admin.trainings.date')} className={inputCls} value={form.date_label} onChange={(e) => setForm({ ...form, date_label: e.target.value })} />
            </div>
            <textarea rows={3} placeholder={t('admin.projects.description')} className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <input placeholder={t('admin.trainings.badge')} className={inputCls} value={form.badge_label} onChange={(e) => setForm({ ...form, badge_label: e.target.value })} />
            <input placeholder="Link Sertifikat (opsional)" className={inputCls} value={form.certificate_url} onChange={(e) => setForm({ ...form, certificate_url: e.target.value })} />
            <div>
              <label className="mb-1 block text-xs text-[#5c6168]">Upload File Sertifikat (PDF/Gambar)</label>
              <input type="file" accept="application/pdf,image/*" onChange={(e) => setCertFile(e.target.files?.[0] || null)} className="text-xs" />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-full border border-black/15 px-5 py-2 text-xs dark:border-white/20">{t('admin.cancel')}</button>
              <button type="submit" className="rounded-full bg-[#0e0e0e] px-5 py-2 text-xs font-semibold text-white dark:bg-white dark:text-[#0b0c0e]">{t('admin.save')}</button>
            </div>
          </form>
        </div>
      )}

      <SaveConfirmDialog
        open={saveConfirmOpen}
        missingFields={missingFields}
        onCancel={() => setSaveConfirmOpen(false)}
        onConfirm={doSave}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Training?"
        message={deleteTarget ? `Yakin ingin menghapus "${deleteTarget.title}"?` : ''}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={async () => {
          setDeleting(true)
          try {
            await adminDelete('trainings', deleteTarget.id)
            setDeleteTarget(null)
            load()
          } finally {
            setDeleting(false)
          }
        }}
      />
    </div>
  )
}
