import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, FolderKanban, GraduationCap, Mail, ArrowRight } from 'lucide-react'
import { fetchAdminDashboard } from '../../api/adminApi'
import { useLanguage } from '../../context/LanguageContext'

export default function Dashboard() {
  const { t } = useLanguage()
  const [stats, setStats] = useState(null)

  useEffect(() => {
    fetchAdminDashboard().then(setStats).catch(() => {})
  }, [])

  const cards = [
    { label: t('admin.dash.totalProjects'), value: stats?.projects_count ?? '—', icon: FolderKanban, to: '/admin/projects' },
    { label: t('admin.dash.awards'), value: stats?.awards_count ?? '—', icon: Award, to: '/admin/awards' },
    { label: t('admin.dash.trainings'), value: stats?.trainings_count ?? '—', icon: GraduationCap, to: '/admin/trainings' },
    { label: t('admin.dash.unreadMessages'), value: stats?.unread_messages_count ?? '—', icon: Mail, to: '/admin/messages' },
  ]

  const shortcuts = [
    { label: t('admin.dash.sc1'), to: '/admin/site-settings' },
    { label: t('admin.dash.sc2'), to: '/admin/sections' },
    { label: t('admin.dash.sc3'), to: '/admin/about' },
    { label: t('admin.dash.sc4'), to: '/admin/projects' },
  ]

  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-tight">{t('admin.dash.title')}</h1>
      <p className="mt-1 text-sm text-[#5c6168] dark:text-zinc-400">
        {t('admin.dash.subtitle')}
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, to }) => (
          <Link
            key={to}
            to={to}
            className="group rounded-2xl border border-black/10 bg-white p-5 transition-all hover:border-black/25 hover:shadow-md dark:border-white/10 dark:bg-[#141518] dark:hover:border-white/25"
          >
            <div className="flex items-center justify-between">
              <Icon className="h-5 w-5 text-[#5c6168] dark:text-zinc-400" />
              <ArrowRight className="h-4 w-4 text-[#767b82] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
            </div>
            <p className="mt-4 font-display text-3xl font-bold">{value}</p>
            <p className="mt-1 text-xs text-[#5c6168] dark:text-zinc-400">{label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-3xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#141518]">
        <h2 className="font-display text-lg font-bold">{t('admin.dash.quickAccess')}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {shortcuts.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="flex items-center justify-between rounded-2xl border border-black/8 bg-[#f7f7f8] px-4 py-3.5 text-sm font-medium transition-colors hover:border-black/25 dark:border-white/8 dark:bg-[#1a1c22] dark:hover:border-white/25"
            >
              <span>{s.label}</span>
              <ArrowRight className="h-4 w-4 text-[#767b82]" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
