import { useEffect, useState } from 'react'
import { Crop, Save, FileUp } from 'lucide-react'
import { fetchAdminProfile, updateAdminProfile } from '../../api/adminApi'
import ImageUploader from '../../components/admin/ImageUploader'
import StatusBanner from '../../components/admin/StatusBanner'
import SaveConfirmDialog from '../../components/admin/SaveConfirmDialog'
import HeroCropModal from '../../components/admin/HeroCropModal'
import { useLanguage } from '../../context/LanguageContext'

export default function SiteSettings() {
  const { t } = useLanguage()
  const [form, setForm] = useState({
    full_name: '',
    display_name: '',
    hero_outline_text: '',
    location: '',
    availability_text: '',
    email: '',
    github_url: '',
    linkedin_url: '',
    instagram_url: '',
    default_theme: 'dark',
    support_badge_enabled: true,
    support_badge_label: 'Support',
    support_badge_count: 300,
    support_badge_url: '',
  })
  const [heroUrl, setHeroUrl] = useState('')
  const [heroFile, setHeroFile] = useState(null)
  const [cropOpen, setCropOpen] = useState(false)
  const [cropSrc, setCropSrc] = useState('')
  const [resumeFile, setResumeFile] = useState(null)
  const [resumeUrl, setResumeUrl] = useState('')
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState(null)
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false)
  const [missingFields, setMissingFields] = useState([])

  useEffect(() => {
    fetchAdminProfile().then((res) => {
      const p = res.profile || {}
      setForm({
        full_name: p.full_name || '',
        display_name: p.display_name || '',
        hero_outline_text: p.hero_outline_text || '',
        location: p.location || '',
        availability_text: p.availability_text || '',
        email: p.email || '',
        github_url: p.github_url || '',
        linkedin_url: p.linkedin_url || '',
        instagram_url: p.instagram_url || '',
        default_theme: p.default_theme || 'dark',
        support_badge_enabled: Boolean(p.support_badge_enabled),
        support_badge_label: p.support_badge_label || '',
        support_badge_count: p.support_badge_count ?? 0,
        support_badge_url: p.support_badge_url || '',
      })
      setHeroUrl(p.hero_image_url || '')
      setResumeUrl(p.resume_url || '')
    })
  }, [])

  const doSave = async () => {
    setSaveConfirmOpen(false)
    setSaving(true)
    setStatus(null)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => {
        fd.append(k, typeof v === 'boolean' ? (v ? '1' : '0') : v)
      })
      if (heroFile) fd.append('hero_image', heroFile)
      if (resumeFile) fd.append('resume_file', resumeFile)

      const res = await updateAdminProfile(fd)
      setHeroUrl(res.profile?.hero_image_url || heroUrl)
      setResumeUrl(res.profile?.resume_url || resumeUrl)
      setHeroFile(null)
      setResumeFile(null)
      setStatus({ type: 'success', text: 'Pengaturan situs & hero berhasil disimpan!' })
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menyimpan pengaturan.' })
    } finally {
      setSaving(false)
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    const missing = []
    if (!form.full_name.trim()) missing.push('Nama Lengkap')
    if (!form.display_name.trim()) missing.push('Nama di Navbar')
    if (!form.email.trim()) missing.push('Email')
    if (!heroFile && !heroUrl) missing.push('Foto Portrait Hero')
    if (missing.length > 0) {
      setMissingFields(missing)
      setSaveConfirmOpen(true)
      return
    }
    doSave()
  }

  const inputCls =
    'w-full rounded-xl border border-black/12 bg-[#f5f6f7] px-3.5 py-2.5 text-sm outline-none focus:border-black/40 dark:border-white/12 dark:bg-[#0e1013] dark:focus:border-white/40'
  const labelCls = 'mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400'

  return (
    <form onSubmit={handleSave}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.site.title')}</h1>
          <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
            {t('admin.site.subtitle')}
          </p>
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

      <StatusBanner status={status} />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-3xl border border-black/10 bg-white p-6 lg:col-span-7 dark:border-white/10 dark:bg-[#141518]">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>{t('admin.site.fullName')}</label>
              <input className={inputCls} value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>{t('admin.site.displayName')}</label>
              <input className={inputCls} value={form.display_name} onChange={(e) => setForm({ ...form, display_name: e.target.value })} />
            </div>
          </div>

          <div>
            <label className={labelCls}>{t('admin.site.outlineText')}</label>
            <input className={inputCls} value={form.hero_outline_text} onChange={(e) => setForm({ ...form, hero_outline_text: e.target.value })} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>{t('admin.site.location')}</label>
              <input className={inputCls} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>{t('admin.site.defaultTheme')}</label>
              <select className={inputCls} value={form.default_theme} onChange={(e) => setForm({ ...form, default_theme: e.target.value })}>
                <option value="dark">Dark Mode</option>
                <option value="light">Light Mode</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelCls}>{t('admin.site.availability')}</label>
            <input className={inputCls} value={form.availability_text} onChange={(e) => setForm({ ...form, availability_text: e.target.value })} />
          </div>

          <hr className="border-black/10 dark:border-white/10" />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Email</label>
              <input type="email" className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>GitHub URL</label>
              <input className={inputCls} value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>LinkedIn URL</label>
              <input className={inputCls} value={form.linkedin_url} onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>Instagram URL</label>
              <input className={inputCls} value={form.instagram_url} onChange={(e) => setForm({ ...form, instagram_url: e.target.value })} />
            </div>
          </div>

          <hr className="border-black/10 dark:border-white/10" />

          <div className="space-y-3">
            <label className="flex items-center gap-2.5 text-sm font-medium">
              <input
                type="checkbox"
                checked={form.support_badge_enabled}
                onChange={(e) => setForm({ ...form, support_badge_enabled: e.target.checked })}
                className="h-4 w-4 rounded"
              />
              {t('admin.site.supportToggle')}
            </label>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className={labelCls}>{t('admin.site.supportLabel')}</label>
                <input className={inputCls} value={form.support_badge_label} onChange={(e) => setForm({ ...form, support_badge_label: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>{t('admin.site.supportCount')}</label>
                <input type="number" className={inputCls} value={form.support_badge_count} onChange={(e) => setForm({ ...form, support_badge_count: Number(e.target.value) })} />
              </div>
              <div>
                <label className={labelCls}>{t('admin.site.supportUrl')}</label>
                <input className={inputCls} value={form.support_badge_url} onChange={(e) => setForm({ ...form, support_badge_url: e.target.value })} />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-3 rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
            <ImageUploader
              label={t('admin.site.heroPhoto')}
              currentUrl={heroUrl}
              onFileSelect={(file) => {
                setHeroFile(file)
                if (file) {
                  const obj = URL.createObjectURL(file)
                  setHeroUrl(obj)
                  setCropSrc(obj)
                  setCropOpen(true)
                }
              }}
              aspectClass="aspect-[3/4]"
              hint={t('admin.site.heroHint')}
            />
            {heroUrl && (
              <button
                type="button"
                onClick={() => {
                  setCropSrc(heroUrl)
                  setCropOpen(true)
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1d63dc]/35 bg-[#1d63dc]/10 px-4 py-2.5 text-xs font-semibold text-[#1d63dc] transition-colors hover:bg-[#1d63dc] hover:text-white dark:border-sky-400/30 dark:text-[#7dd3fc] dark:hover:bg-[#2563eb] dark:hover:text-white"
              >
                <Crop className="h-3.5 w-3.5" />
                Crop & Preview Foto Hero
              </button>
            )}
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
            <label className={labelCls}>{t('admin.site.cvFile')}</label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-black/20 px-4 py-6 text-xs font-medium text-[#5c6168] hover:border-black/40 dark:border-white/20 dark:text-zinc-300 dark:hover:border-white/40">
              <FileUp className="h-4 w-4" />
              <span>{resumeFile ? resumeFile.name : t('admin.site.pickCv')}</span>
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              />
            </label>
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs font-medium underline"
              >
                {t('admin.site.viewCv')}
              </a>
            )}
          </div>
        </div>
      </div>
      <HeroCropModal
        open={cropOpen}
        imageSrc={cropSrc}
        outlineText={form.hero_outline_text || form.display_name || 'VRITA'}
        onClose={() => setCropOpen(false)}
        onApply={async (file, previewUrl) => {
          setHeroFile(file)
          setHeroUrl(previewUrl)
          setCropOpen(false)
          setSaving(true)
          setStatus(null)
          try {
            const fd = new FormData()
            fd.append('hero_image', file)
            const res = await updateAdminProfile(fd)
            if (res.profile?.hero_image_url) {
              setHeroUrl(`${res.profile.hero_image_url}?t=${Date.now()}`)
            }
            setHeroFile(null)
            setStatus({ type: 'success', text: 'Hasil crop langsung tersimpan ke website publik!' })
          } catch (err) {
            setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menyimpan hasil crop.' })
          } finally {
            setSaving(false)
          }
        }}
      />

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
