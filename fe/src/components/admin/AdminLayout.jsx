import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Award,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  IdCard,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  Shield,
  Sparkles,
  User,
  Wrench,
  X,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'
import ThemeToggle from '../common/ThemeToggle'

const NAV_ITEMS = [
  { to: '/admin', labelKey: 'admin.nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/site-settings', labelKey: 'admin.nav.siteSettings', icon: Settings },
  { to: '/admin/sections', labelKey: 'admin.nav.sections', icon: FileText },
  { to: '/admin/about', labelKey: 'admin.nav.about', icon: User },
  { to: '/admin/projects', labelKey: 'admin.nav.projects', icon: FolderKanban },
  { to: '/admin/capabilities', labelKey: 'admin.nav.capabilities', icon: Sparkles },
  { to: '/admin/tools', labelKey: 'admin.nav.tools', icon: Wrench },
  { to: '/admin/awards', labelKey: 'admin.nav.awards', icon: Award },
  { to: '/admin/trainings', labelKey: 'admin.nav.trainings', icon: GraduationCap },
  { to: '/admin/lanyard', labelKey: 'admin.nav.lanyard', icon: IdCard },
  { to: '/admin/messages', labelKey: 'admin.nav.messages', icon: Mail },
  { to: '/admin/account', labelKey: 'admin.nav.account', icon: Shield },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const { lang, setLang, t } = useLanguage()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 dark:border-white/10">
        <Link to="/admin" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0e0e0e] font-display text-xs font-bold text-white dark:bg-white dark:text-[#0b0c0e]">
            V
          </span>
          <div>
            <p className="font-display text-sm font-bold text-[#0e0e0e] dark:text-white">
              Master CMS
            </p>
            <p className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[#767b82] dark:text-zinc-500">
              {t('admin.subtitle')}
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1 text-[#5c6168] lg:hidden dark:text-zinc-400"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map(({ to, labelKey, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[#1d63dc] text-white shadow-[0_6px_18px_rgba(29,99,220,0.32)] dark:bg-[#2563eb]'
                  : 'text-[#4a5d7a] hover:bg-blue-500/8 hover:text-[#1d63dc] dark:text-[#93a8c7] dark:hover:bg-sky-400/10 dark:hover:text-[#7dd3fc]'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{t(labelKey)}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-black/10 p-3 dark:border-white/10">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-2 flex items-center justify-between rounded-xl border border-black/10 px-3.5 py-2.5 text-xs font-medium text-[#0e0e0e] transition-colors hover:bg-black/5 dark:border-white/10 dark:text-zinc-200 dark:hover:bg-white/5"
        >
          <span>{t('admin.viewSite')}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <div className="flex items-center justify-between gap-2 rounded-xl bg-black/[0.04] px-3 py-2.5 dark:bg-white/[0.04]">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#0e0e0e] dark:text-white">
              {user?.name || 'Admin'}
            </p>
            <p className="truncate text-[10px] text-[#767b82] dark:text-zinc-500">
              {user?.email}
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#5c6168] transition-colors hover:bg-red-500/10 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[#f5f9ff] text-[#0b162c] transition-colors dark:bg-[#070b14] dark:text-[#f0f6ff]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-blue-900/10 bg-white lg:block dark:border-sky-400/12 dark:bg-[#0a101d]">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 bg-white shadow-2xl dark:bg-[#111214]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-black/10 bg-white/80 px-4 py-3 backdrop-blur-md lg:px-8 dark:border-white/10 dark:bg-[#111214]/80">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 text-[#0e0e0e] lg:hidden dark:border-white/10 dark:text-white"
          >
            <Menu className="h-4 w-4" />
          </button>
          <p className="hidden font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#767b82] lg:block dark:text-zinc-500">
            {t('admin.tagline')}
          </p>
          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Language switcher"
              className="relative flex items-center rounded-full border border-black/10 bg-black/[0.04] p-0.5 dark:border-white/15 dark:bg-white/[0.06]"
            >
              {['en', 'id'].map((code) => {
                const active = lang === code
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`relative rounded-full px-2.5 py-1 font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? 'text-white dark:text-[#0b0c0e]'
                        : 'text-[#5c6168] hover:text-[#0e0e0e] dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="adminLangPill"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#1d63dc] shadow-[0_2px_10px_rgba(29,99,220,0.4)] dark:bg-[#2563eb]"
                      />
                    )}
                    {code === 'en' ? 'ENG' : 'IDN'}
                  </button>
                )
              })}
            </div>
            <ThemeToggle />
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
