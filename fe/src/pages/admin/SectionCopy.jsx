import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { fetchAdminSections, updateAdminSections } from '../../api/adminApi'
import StatusBanner from '../../components/admin/StatusBanner'
import { useLanguage } from '../../context/LanguageContext'

const LABELS = {
  work: 'Section: Work Gallery',
  capabilities: 'Section: What I Can Do',
  about: 'Section: About Me',
  awards: 'Section: Awards & Achievements',
  trainings: 'Section: Trainings & Workshops',
  projects_technical: 'Halaman Projects: Technical',
  projects_digital: 'Halaman Projects: Digital',
  projects_cta: 'Halaman Projects: Banner CTA',
  contact: 'Section: Contact',
}

export default function SectionCopy() {
  const { t } = useLanguage()
  const [sections, setSections] = useState([])
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchAdminSections().then((res) => setSections(res.sections || []))
  }, [])

  const updateField = (key, field, value) => {
    setSections((prev) =>
      prev.map((s) => (s.section_key === key ? { ...s, [field]: value } : s))
    )
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setStatus(null)
    try {
      await updateAdminSections(sections)
      setStatus({ type: 'success', text: 'Semua teks section berhasil diperbarui!' })
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Gagal menyimpan teks section.' })
    } finally {
      setSaving(false)
    }
  }

  const inputCls =
    'w-full rounded-xl border border-black/12 bg-[#f5f6f7] px-3 py-2 text-sm outline-none focus:border-black/40 dark:border-white/12 dark:bg-[#0e1013] dark:focus:border-white/40'

  return (
    <form onSubmit={handleSave}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.sections.title')}</h1>
          <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
            {t('admin.sections.subtitle')}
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

      <div className="space-y-4">
        {sections.map((sec) => (
          <div
            key={sec.section_key}
            className="rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]"
          >
            <h2 className="font-display text-base font-bold">
              {t(`admin.sections.card.${sec.section_key}`) || LABELS[sec.section_key] || sec.section_key}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
                  {t('admin.sections.eyebrow')}
                </label>
                <input
                  className={inputCls}
                  value={sec.eyebrow || ''}
                  onChange={(e) => updateField(sec.section_key, 'eyebrow', e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
                  {t('admin.sections.heading')}
                </label>
                <input
                  className={inputCls}
                  value={sec.title || ''}
                  onChange={(e) => updateField(sec.section_key, 'title', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
                  {t('admin.sections.desc')}
                </label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={sec.subtitle || ''}
                  onChange={(e) => updateField(sec.section_key, 'subtitle', e.target.value)}
                />
              </div>
              {sec.section_key === 'work' && (
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
                    {t('admin.sections.ctaLabel')}
                  </label>
                  <input
                    className={inputCls}
                    value={sec.cta_label || ''}
                    onChange={(e) => updateField(sec.section_key, 'cta_label', e.target.value)}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </form>
  )
}
