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
  issuer: '',
  year: '',
  description: '',
  icon_name: 'trophy',
  certificate_url: '',
  is_active: true,
  sort_order: 0,
}

export default function AwardsManager() {
  const { t } = useLanguage()
  const [awards, setAwards] = useState([])
  const [photos, setPhotos] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [certFile, setCertFile] = useState(null)
  const [photoFile, setPhotoFile] = useState(null)
  const [photoCaption, setPhotoCaption] = useState('')
  const [photoUploaderKey, setPhotoUploaderKey] = useState(0)
  const [editingPhoto, setEditingPhoto] = useState(null)
  const [editPhotoForm, setEditPhotoForm] = useState({ caption: '', sort_order: 0 })
  const [editPhotoFile, setEditPhotoFile] = useState(null)
  const [savingPhoto, setSavingPhoto] = useState(false)
  const [status, setStatus] = useState(null)
  const [deleteAward, setDeleteAward] = useState(null)
  const [deletePhoto, setDeletePhoto] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false)
  const [missingFields, setMissingFields] = useState([])

  const load = () => {
    adminList('awards').then((res) => setAwards(res.data || []))
    adminList('award-photos').then((res) => setPhotos(res.data || []))
  }
  useEffect(() => {
    load()
  }, [])

  const doSaveAward = async () => {
    setSaveConfirmOpen(false)
    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => fd.append(k, typeof v === 'boolean' ? (v ? '1' : '0') : v))
    if (certFile) fd.append('certificate_file', certFile)
    try {
      if (editing === 'new') await adminCreate('awards', fd, true)
      else await adminUpdate('awards', editing, fd, true)
      setEditing(null)
      setCertFile(null)
      setStatus({ type: 'success', text: 'Award berhasil disimpan!' })
      load()
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menyimpan award.' })
    }
  }

  const handleSaveAward = (e) => {
    e.preventDefault()
    const missing = []
    if (!form.title.trim()) missing.push('Judul Penghargaan')
    if (!form.issuer.trim()) missing.push('Penyelenggara')
    if (!form.year.trim()) missing.push('Tahun')
    if (missing.length > 0) {
      setMissingFields(missing)
      setSaveConfirmOpen(true)
      return
    }
    doSaveAward()
  }

  const handleAddPhoto = async (e) => {
    e.preventDefault()
    if (!photoFile) return
    const fd = new FormData()
    fd.append('image', photoFile)
    fd.append('caption', photoCaption)
    fd.append('is_active', '1')
    fd.append('sort_order', String(photos.length + 1))
    try {
      await adminCreate('award-photos', fd, true)
      setPhotoFile(null)
      setPhotoCaption('')
      setPhotoUploaderKey((k) => k + 1)
      setStatus({ type: 'success', text: 'Foto galeri berhasil ditambahkan!' })
      load()
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal upload foto.' })
    }
  }

  const openEditPhoto = (photo) => {
    setEditingPhoto(photo)
    setEditPhotoForm({ caption: photo.caption || '', sort_order: photo.sort_order ?? 0 })
    setEditPhotoFile(null)
  }

  const handleSaveEditPhoto = async (e) => {
    e.preventDefault()
    if (!editingPhoto) return
    setSavingPhoto(true)
    setStatus(null)
    try {
      const fd = new FormData()
      fd.append('caption', editPhotoForm.caption)
      fd.append('sort_order', String(editPhotoForm.sort_order))
      if (editPhotoFile) fd.append('image', editPhotoFile)
      await adminUpdate('award-photos', editingPhoto.id, fd, true)
      setEditingPhoto(null)
      setEditPhotoFile(null)
      setStatus({ type: 'success', text: 'Foto galeri berhasil diperbarui!' })
      load()
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal memperbarui foto.' })
    } finally {
      setSavingPhoto(false)
    }
  }

  const inputCls =
    'w-full rounded-xl border border-black/12 bg-[#f5f6f7] px-3 py-2 text-sm outline-none dark:border-white/12 dark:bg-[#0e1013]'

  return (
    <div className="space-y-10">
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.awards.title')}</h1>
            <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
              {t('admin.awards.subtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditing('new')
              setForm({ ...EMPTY, sort_order: awards.length + 1 })
              setCertFile(null)
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase text-white dark:bg-white dark:text-[#0b0c0e]"
          >
            <Plus className="h-4 w-4" /> {t('admin.awards.addBtn')}
          </button>
        </div>

        <StatusBanner status={status} />

        <div className="space-y-3">
          {awards.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#141518]">
              <div>
                <h3 className="font-display text-lg font-bold">{a.title}</h3>
                <p className="text-xs text-[#5c6168] dark:text-zinc-400">{a.issuer} {a.year ? `• ${a.year}` : ''}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(a.id)
                    setForm({
                      title: a.title || '',
                      issuer: a.issuer || '',
                      year: a.year || '',
                      description: a.description || '',
                      icon_name: a.icon_name || 'trophy',
                      certificate_url: a.certificate_url || '',
                      is_active: Boolean(a.is_active),
                      sort_order: a.sort_order ?? 0,
                    })
                    setCertFile(null)
                  }}
                  className="rounded-xl border border-black/12 p-2 dark:border-white/12"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteAward(a)}
                  className="rounded-xl border border-red-500/20 p-2 text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bento Gallery Photos */}
      <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
        <h2 className="font-display text-xl font-bold">{t('admin.awards.galleryTitle')}</h2>
        <form onSubmit={handleAddPhoto} className="mt-4 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <ImageUploader key={photoUploaderKey} onFileSelect={setPhotoFile} aspectClass="aspect-video" />
          </div>
          <div className="flex flex-col justify-center gap-3 md:col-span-7">
            <input placeholder={t('admin.awards.caption')} className={inputCls} value={photoCaption} onChange={(e) => setPhotoCaption(e.target.value)} />
            <button type="submit" disabled={!photoFile} className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold uppercase text-white disabled:opacity-40 dark:bg-white dark:text-[#0b0c0e]">
              <Plus className="h-4 w-4" /> {t('admin.awards.uploadBtn')}
            </button>
          </div>
        </form>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {photos.map((p) => (
            <div key={p.id} className="group relative overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
              <img src={p.image_url} alt={p.caption || 'Award'} className="aspect-square w-full object-cover" />
              {p.caption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2.5 py-2 text-[11px] text-white">
                  {p.caption}
                </div>
              )}
              <div className="absolute right-2 top-2 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEditPhoto(p)}
                  title="Edit Foto"
                  className="rounded-full bg-black/70 p-1.5 text-white transition-colors hover:bg-black"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeletePhoto(p)}
                  title="Hapus Foto"
                  className="rounded-full bg-black/70 p-1.5 text-white transition-colors hover:bg-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editing !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSaveAward} className="w-full max-w-lg space-y-4 rounded-3xl bg-white p-6 shadow-2xl dark:bg-[#141518]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">{editing === 'new' ? 'Tambah Award' : 'Edit Award'}</h2>
              <button type="button" onClick={() => setEditing(null)}><X className="h-5 w-5" /></button>
            </div>
            <input placeholder="Judul Penghargaan" className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Penyelenggara" className={inputCls} value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} />
              <input placeholder="Tahun" className={inputCls} value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
            </div>
            <textarea rows={3} placeholder="Deskripsi singkat" className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <input placeholder="Link Sertifikat (opsional)" className={inputCls} value={form.certificate_url} onChange={(e) => setForm({ ...form, certificate_url: e.target.value })} />
            <div>
              <label className="mb-1 block text-xs text-[#5c6168]">{t('admin.awards.certFile')}</label>
              <input type="file" accept="application/pdf,image/*" onChange={(e) => setCertFile(e.target.files?.[0] || null)} className="text-xs" />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-full border border-black/15 px-5 py-2 text-xs dark:border-white/20">{t('admin.cancel')}</button>
              <button type="submit" className="rounded-full bg-[#0e0e0e] px-5 py-2 text-xs font-semibold text-white dark:bg-white dark:text-[#0b0c0e]">{t('admin.save')}</button>
            </div>
          </form>
        </div>
      )}

      {editingPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form onSubmit={handleSaveEditPhoto} className="w-full max-w-md space-y-4 rounded-3xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#141518]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Edit Foto Galeri</h2>
              <button type="button" onClick={() => setEditingPhoto(null)} className="rounded-lg p-1 hover:bg-black/5 dark:hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ImageUploader
              label="Ganti Foto (opsional)"
              currentUrl={editingPhoto.image_url}
              onFileSelect={setEditPhotoFile}
              aspectClass="aspect-video"
            />
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-[#5c6168] dark:text-zinc-400">
                Caption
              </label>
              <input
                placeholder="Caption singkat (opsional)"
                className={inputCls}
                value={editPhotoForm.caption}
                onChange={(e) => setEditPhotoForm({ ...editPhotoForm, caption: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-[#5c6168] dark:text-zinc-400">
                Urutan (1–6)
              </label>
              <input
                type="number"
                className={inputCls}
                value={editPhotoForm.sort_order}
                onChange={(e) => setEditPhotoForm({ ...editPhotoForm, sort_order: Number(e.target.value) })}
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingPhoto(null)} className="rounded-full border border-black/15 px-5 py-2 text-xs font-semibold dark:border-white/20">
                Batal
              </button>
              <button type="submit" disabled={savingPhoto} className="rounded-full bg-[#0e0e0e] px-5 py-2 text-xs font-semibold text-white disabled:opacity-50 dark:bg-white dark:text-[#0b0c0e]">
                {savingPhoto ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </form>
        </div>
      )}

      <SaveConfirmDialog
        open={saveConfirmOpen}
        missingFields={missingFields}
        onCancel={() => setSaveConfirmOpen(false)}
        onConfirm={doSaveAward}
      />

      <ConfirmDialog
        open={Boolean(deleteAward)}
        title="Hapus Award?"
        message={deleteAward ? `Yakin ingin menghapus penghargaan "${deleteAward.title}"?` : ''}
        loading={deleting}
        onCancel={() => setDeleteAward(null)}
        onConfirm={async () => {
          setDeleting(true)
          try {
            await adminDelete('awards', deleteAward.id)
            setDeleteAward(null)
            load()
          } finally {
            setDeleting(false)
          }
        }}
      />

      <ConfirmDialog
        open={Boolean(deletePhoto)}
        title="Hapus Foto Galeri?"
        message="Yakin ingin menghapus foto ini dari galeri awards?"
        loading={deleting}
        onCancel={() => setDeletePhoto(null)}
        onConfirm={async () => {
          setDeleting(true)
          try {
            await adminDelete('award-photos', deletePhoto.id)
            setDeletePhoto(null)
            load()
          } finally {
            setDeleting(false)
          }
        }}
      />
    </div>
  )
}
