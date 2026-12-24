import { useEffect, useState } from 'react'
import { Plus, Save, Trash2 } from 'lucide-react'
import { fetchAdminProfile, updateAdminProfile } from '../../api/adminApi'
import ImageUploader from '../../components/admin/ImageUploader'
import StatusBanner from '../../components/admin/StatusBanner'
import SaveConfirmDialog from '../../components/admin/SaveConfirmDialog'
import { useLanguage } from '../../context/LanguageContext'

export default function AboutManager() {
  const { t } = useLanguage()
  const [bio, setBio] = useState('')
  const [isVerified, setIsVerified] = useState(true)
  const [stats, setStats] = useState([])
  const [currently, setCurrently] = useState([])
  const [education, setEducation] = useState([])
  const [traitsText, setTraitsText] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [avatarFile, setAvatarFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState(null)
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false)
  const [missingFields, setMissingFields] = useState([])

  useEffect(() => {
    fetchAdminProfile().then((res) => {
      const p = res.profile || {}
      setBio(p.bio || '')
      setIsVerified(p.is_verified_badge !== false)
      setStats(Array.isArray(p.stats) ? p.stats : [])
      setCurrently(Array.isArray(p.currently) ? p.currently : [])
      setEducation(Array.isArray(p.education) ? p.education : [])
      setTraitsText(Array.isArray(p.traits) ? p.traits.join('\n') : '')
      setAvatarUrl(p.avatar_url || '')
    })
  }, [])

  const doSave = async () => {
    setSaveConfirmOpen(false)
    setSaving(true)
    setStatus(null)
    try {
      const fd = new FormData()
      fd.append('bio', bio)
      fd.append('is_verified_badge', isVerified ? '1' : '0')
      fd.append('stats', JSON.stringify(stats.filter((s) => s.value || s.label)))
      fd.append('currently', JSON.stringify(currently.filter((c) => c.title || c.value)))
      fd.append('education', JSON.stringify(education.filter((e) => e.institution || e.degree || e.period)))
      fd.append(
        'traits',
        JSON.stringify(
          traitsText
            .split('\n')
            .map((t) => t.trim())
            .filter(Boolean)
        )
      )
      if (avatarFile) fd.append('avatar', avatarFile)

      const res = await updateAdminProfile(fd)
      setAvatarUrl(res.profile?.avatar_url || avatarUrl)
      setAvatarFile(null)
      setStatus({ type: 'success', text: 'Data About Me berhasil disimpan!' })
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menyimpan data About Me.' })
    } finally {
      setSaving(false)
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    const missing = []
    if (!bio.trim()) missing.push('Paragraf Bio')
    if (!avatarFile && !avatarUrl) missing.push('Foto Avatar')
    if (stats.filter((s) => s.value || s.label).length === 0) missing.push('Statistik')
    if (education.filter((x) => x.institution || x.degree || x.period).length === 0) missing.push('Riwayat Pendidikan')
    if (missing.length > 0) {
      setMissingFields(missing)
      setSaveConfirmOpen(true)
      return
    }
    doSave()
  }

  const inputCls =
    'w-full rounded-xl border border-black/12 bg-[#f5f6f7] px-3 py-2 text-sm outline-none focus:border-black/40 dark:border-white/12 dark:bg-[#0e1013] dark:focus:border-white/40'

  return (
    <form onSubmit={handleSave}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.about.title')}</h1>
          <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
            {t('admin.about.subtitle')}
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
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
              {t('admin.about.bioLabel')}
            </label>
            <textarea rows={5} className={inputCls} value={bio} onChange={(e) => setBio(e.target.value)} />
            <label className="mt-4 flex items-center gap-2 text-sm font-medium">
              <input type="checkbox" checked={isVerified} onChange={(e) => setIsVerified(e.target.checked)} className="h-4 w-4 rounded" />
              {t('admin.about.verifiedLabel')}
            </label>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-bold">{t('admin.about.statsTitle')}</h2>
              <button
                type="button"
                onClick={() => setStats([...stats, { value: '', label: '' }])}
                className="inline-flex items-center gap-1 rounded-full border border-black/15 px-3 py-1 text-xs font-medium dark:border-white/20"
              >
                <Plus className="h-3.5 w-3.5" /> {t('admin.add')}
              </button>
            </div>
            <div className="space-y-3">
              {stats.map((st, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    placeholder="20+"
                    className={`${inputCls} w-28`}
                    value={st.value}
                    onChange={(e) => setStats(stats.map((x, i) => (i === idx ? { ...x, value: e.target.value } : x)))}
                  />
                  <input
                    placeholder="PROJECTS"
                    className={inputCls}
                    value={st.label}
                    onChange={(e) => setStats(stats.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)))}
                  />
                  <button
                    type="button"
                    onClick={() => setStats(stats.filter((_, i) => i !== idx))}
                    className="rounded-xl p-2 text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-bold">{t('admin.about.currentlyTitle')}</h2>
              <button
                type="button"
                onClick={() => setCurrently([...currently, { title: '', value: '' }])}
                className="inline-flex items-center gap-1 rounded-full border border-black/15 px-3 py-1 text-xs font-medium dark:border-white/20"
              >
                <Plus className="h-3.5 w-3.5" /> {t('admin.add')}
              </button>
            </div>
            <div className="space-y-3">
              {currently.map((c, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    placeholder="Building"
                    className={`${inputCls} w-36`}
                    value={c.title}
                    onChange={(e) => setCurrently(currently.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)))}
                  />
                  <input
                    placeholder="Web & digital projects"
                    className={inputCls}
                    value={c.value}
                    onChange={(e) => setCurrently(currently.map((x, i) => (i === idx ? { ...x, value: e.target.value } : x)))}
                  />
                  <button
                    type="button"
                    onClick={() => setCurrently(currently.filter((_, i) => i !== idx))}
                    className="rounded-xl p-2 text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Education Flow Editor */}
          <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-bold">{t('admin.about.educationTitle')}</h2>
              <button
                type="button"
                onClick={() => setEducation([...education, { period: '', institution: '', degree: '', note: '' }])}
                className="inline-flex items-center gap-1 rounded-full border border-black/15 px-3 py-1 text-xs font-medium dark:border-white/20"
              >
                <Plus className="h-3.5 w-3.5" /> {t('admin.add')}
              </button>
            </div>
            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-black/8 bg-[#f7f7f8] p-4 dark:border-white/10 dark:bg-[#0e1013]"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#767b82] dark:text-zinc-500">
                      #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEducation(education.filter((_, i) => i !== idx))}
                      className="rounded-lg p-1 text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <input
                      placeholder="2022 - 2026"
                      className={inputCls}
                      value={edu.period || ''}
                      onChange={(e) => setEducation(education.map((x, i) => (i === idx ? { ...x, period: e.target.value } : x)))}
                    />
                    <input
                      placeholder="Nama Universitas / Sekolah"
                      className={`${inputCls} sm:col-span-2`}
                      value={edu.institution || ''}
                      onChange={(e) => setEducation(education.map((x, i) => (i === idx ? { ...x, institution: e.target.value } : x)))}
                    />
                  </div>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    <input
                      placeholder="Gelar / Jurusan"
                      className={inputCls}
                      value={edu.degree || ''}
                      onChange={(e) => setEducation(education.map((x, i) => (i === idx ? { ...x, degree: e.target.value } : x)))}
                    />
                    <input
                      placeholder="Keterangan / IPK (opsional)"
                      className={inputCls}
                      value={edu.note || ''}
                      onChange={(e) => setEducation(education.map((x, i) => (i === idx ? { ...x, note: e.target.value } : x)))}
                    />
                  </div>
                </div>
              ))}
              {education.length === 0 && (
                <p className="text-xs text-[#767b82] dark:text-zinc-500">
                  Belum ada riwayat pendidikan. Klik <b>Tambah</b> untuk menambahkan.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
            <ImageUploader
              label={t('admin.about.avatarLabel')}
              currentUrl={avatarUrl}
              onFileSelect={setAvatarFile}
              aspectClass="aspect-square"
            />
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
              {t('admin.about.traitsLabel')}
            </label>
            <textarea
              rows={5}
              className={inputCls}
              value={traitsText}
              onChange={(e) => setTraitsText(e.target.value)}
              placeholder={'Problem Solver\nUser-Focused\nDetail-Oriented'}
            />
          </div>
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
