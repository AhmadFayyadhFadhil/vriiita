import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { fetchAdminProfile, updateAdminProfile } from '../../api/adminApi'
import ImageUploader from '../../components/admin/ImageUploader'
import StatusBanner from '../../components/admin/StatusBanner'
import SaveConfirmDialog from '../../components/admin/SaveConfirmDialog'
import ContactLanyard from '../../components/sections/ContactLanyard'
import { useLanguage } from '../../context/LanguageContext'

export default function LanyardManager() {
  const { t } = useLanguage()
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({
    enabled: true,
    strap_text: 'VRITA',
    badge_label: 'ID PASS',
    name: 'VRITA',
    subtitle: 'Indonesia',
    code: '#001',
    show_verified: true,
  })
  const [photoUrl, setPhotoUrl] = useState('')
  const [photoFile, setPhotoFile] = useState(null)
  const [previewObjUrl, setPreviewObjUrl] = useState('')
  const [removePhoto, setRemovePhoto] = useState(false)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState(null)
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false)
  const [missingFields, setMissingFields] = useState([])

  useEffect(() => {
    fetchAdminProfile().then((res) => {
      const p = res.profile || {}
      setProfile(p)
      const l = p.lanyard || {}
      setForm({
        enabled: l.enabled !== false,
        strap_text: l.strap_text || p.display_name || 'VRITA',
        badge_label: l.badge_label || 'ID PASS',
        name: l.name || p.display_name || 'VRITA',
        subtitle: l.subtitle || p.location || 'Indonesia',
        code: l.code || '#001',
        show_verified: l.show_verified !== false,
      })
      setPhotoUrl(p.lanyard_photo_url || '')
    })
  }, [])

  const handleFileSelect = (file) => {
    setPhotoFile(file)
    if (file) {
      setPreviewObjUrl(URL.createObjectURL(file))
      setRemovePhoto(false)
    } else {
      setPreviewObjUrl('')
      setRemovePhoto(Boolean(photoUrl))
    }
  }

  const doSave = async () => {
    setSaveConfirmOpen(false)
    setSaving(true)
    setStatus(null)
    try {
      const fd = new FormData()
      fd.append('lanyard', JSON.stringify(form))
      if (photoFile) fd.append('lanyard_photo', photoFile)
      if (removePhoto) fd.append('remove_lanyard_photo', '1')

      const res = await updateAdminProfile(fd)
      const p = res.profile || {}
      setProfile(p)
      setPhotoUrl(p.lanyard_photo_url || '')
      setPhotoFile(null)
      setPreviewObjUrl('')
      setRemovePhoto(false)
      setStatus({ type: 'success', text: 'Pengaturan lanyard berhasil disimpan!' })
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menyimpan lanyard.' })
    } finally {
      setSaving(false)
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    const missing = []
    if (!form.name.trim()) missing.push('Nama di Kartu')
    if (!form.strap_text.trim()) missing.push('Teks di Tali')
    if (!form.subtitle.trim()) missing.push('Subtitle / Lokasi')
    if (missing.length > 0) {
      setMissingFields(missing)
      setSaveConfirmOpen(true)
      return
    }
    doSave()
  }

  const livePhoto = removePhoto
    ? profile?.avatar_url || profile?.hero_image_url || ''
    : previewObjUrl || photoUrl || profile?.avatar_url || profile?.hero_image_url || ''

  const inputCls =
    'w-full rounded-xl border border-blue-900/12 bg-[#f5f9ff] px-3.5 py-2.5 text-sm outline-none focus:border-[#1d63dc] dark:border-sky-400/15 dark:bg-[#0a101d] dark:focus:border-sky-400/50'
  const labelCls = 'mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#4a5d7a] dark:text-[#93a8c7]'

  return (
    <form onSubmit={handleSave}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.lanyard.title')}</h1>
          <p className="mt-1 text-sm text-[#4a5d7a] dark:text-[#93a8c7]">
            {t('admin.lanyard.subtitle')}
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#1d63dc] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_6px_18px_rgba(29,99,220,0.3)] hover:bg-[#1552be] disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? t('admin.saving') : t('admin.saveChanges')}
        </button>
      </div>

      <StatusBanner status={status} />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form Controls */}
        <div className="space-y-5 rounded-3xl border border-blue-900/10 bg-white p-6 lg:col-span-7 dark:border-sky-400/15 dark:bg-[#0e1627]">
          <div className="flex flex-wrap gap-5">
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={form.enabled}
                onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
                className="h-4 w-4 rounded accent-[#1d63dc]"
              />
              {t('admin.lanyard.enable')}
            </label>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={form.show_verified}
                onChange={(e) => setForm({ ...form, show_verified: e.target.checked })}
                className="h-4 w-4 rounded accent-[#1d63dc]"
              />
              {t('admin.lanyard.verified')}
            </label>
          </div>

          <ImageUploader
            label={t('admin.lanyard.photo')}
            currentUrl={removePhoto ? '' : previewObjUrl || photoUrl}
            onFileSelect={handleFileSelect}
            aspectClass="aspect-[4/4.2] max-w-[220px]"
            hint={t('admin.lanyard.photoHint')}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>{t('admin.lanyard.strapText')}</label>
              <input
                className={inputCls}
                value={form.strap_text}
                onChange={(e) => setForm({ ...form, strap_text: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>{t('admin.lanyard.badgeLabel')}</label>
              <input
                className={inputCls}
                value={form.badge_label}
                onChange={(e) => setForm({ ...form, badge_label: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>{t('admin.lanyard.cardName')}</label>
              <input
                className={inputCls}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>{t('admin.lanyard.cardSubtitle')}</label>
              <input
                className={inputCls}
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>{t('admin.lanyard.cardCode')}</label>
              <input
                className={inputCls}
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Live Interactive Preview */}
        <div className="flex flex-col items-center rounded-3xl border border-blue-900/10 bg-[#eef4fc] p-6 lg:col-span-5 dark:border-sky-400/15 dark:bg-[#070b14]">
          <p className="mb-2 font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#4a5d7a] dark:text-[#93a8c7]">
            {t('admin.lanyard.preview')}
          </p>
          <ContactLanyard
            profile={profile}
            previewOverride={{
              ...form,
              enabled: true,
              photo_url: livePhoto,
            }}
          />
          <p className="mt-2 text-center text-[11px] text-[#6b7f9c] dark:text-[#647b9e]">
            {t('admin.lanyard.dragHint')}
          </p>
        </div>
      </div>
      <SaveConfirmDialog
        open={saveConfirmOpen}
        missingFields={missingFields}
        loading={saving}
        onCancel={() => setSaveConfirmOpen(false)}
        onConfirm={doSave}
      />
    </form>
  )
}
