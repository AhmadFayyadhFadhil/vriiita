import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from 'lucide-react'
import { fetchPortfolio, fetchProjects } from '../api/publicApi'
import Navbar from '../components/common/Navbar'
import ContourBg from '../components/common/ContourBg'
import TypewriterHeading from '../components/common/TypewriterHeading'
import ContactModal from '../components/common/ContactModal'
import ProjectDetailModal from '../components/projects/ProjectDetailModal'
import { useLanguage } from '../context/LanguageContext'

const PROJ_CACHE_KEY = 'vrita_projects_cache'

const readProjCache = () => {
  try {
    const raw = localStorage.getItem(PROJ_CACHE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export default function Projects() {
  const { t, tx } = useLanguage()
  const cached = readProjCache()
  const [profile, setProfile] = useState(cached?.profile || {})
  const [sections, setSections] = useState(cached?.sections || {})
  const [projects, setProjects] = useState(cached?.projects || [])
  const [activeTab, setActiveTab] = useState('technical')
  const [contactOpen, setContactOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    Promise.all([fetchPortfolio().catch(() => null), fetchProjects().catch(() => null)]).then(
      ([portfolioRes, projRes]) => {
        const nextProfile = portfolioRes?.profile || profile
        const nextSections = portfolioRes?.sections || sections
        const nextProjects = projRes?.data || projects
        if (portfolioRes) {
          setProfile(nextProfile)
          setSections(nextSections)
        }
        if (projRes?.data) setProjects(nextProjects)
        try {
          localStorage.setItem(
            PROJ_CACHE_KEY,
            JSON.stringify({ profile: nextProfile, sections: nextSections, projects: nextProjects })
          )
        } catch {
          // ignore
        }
      }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const technical = projects.filter((p) => p.category === 'technical')
  const digital = projects.filter((p) => p.category === 'digital')

  return (
    <div className="min-h-screen bg-[#e9eaec] text-[#0e0e0e] transition-colors duration-300 dark:bg-[#0b0c0e] dark:text-[#f5f5f5]">
      <Navbar
        profile={profile}
        isProjectsPage
        activeProjectTab={activeTab}
        onProjectTabChange={setActiveTab}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="relative pt-28 pb-20">
        <ContourBg className="opacity-50" />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#5c6168] transition-colors hover:text-[#0e0e0e] dark:text-zinc-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t('projects.backHome')}
          </Link>

          {/* Technical Projects List */}
          <section id="technical" className="mt-12 scroll-mt-28">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#5c6168] dark:text-zinc-400">
              {tx(sections.projects_technical?.eyebrow, 'projects.techEyebrow')}
            </p>
            <TypewriterHeading
              text={tx(sections.projects_technical?.title, 'projects.techTitle')}
              className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] text-[#0e0e0e] md:text-5xl dark:text-white"
            />
            <p className="mt-3 max-w-xl text-sm text-[#5c6168] dark:text-zinc-400">
              {tx(sections.projects_technical?.subtitle, 'projects.techSubtitle')}
            </p>

            <div className="mt-10 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
              {technical.map((proj, idx) => (
                <motion.button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.04, duration: 0.4 }}
                  className="group flex w-full flex-col justify-between gap-4 py-7 text-left transition-colors hover:bg-black/[0.02] sm:flex-row sm:items-center sm:px-3 dark:hover:bg-white/[0.025]"
                >
                  <div className="flex items-start gap-5">
                    <span className="font-mono-label pt-1 text-xs text-[#767b82] dark:text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-[#0e0e0e] transition-transform group-hover:translate-x-1 md:text-2xl dark:text-white">
                          {proj.title}
                        </h3>
                        {proj.framework_badge && (
                          <span className="rounded-full border border-black/12 bg-white px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#5c6168] dark:border-white/15 dark:bg-[#141518] dark:text-zinc-300">
                            {proj.framework_badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 max-w-2xl text-sm text-[#5c6168] dark:text-zinc-400">
                        {proj.summary}
                      </p>
                      {Array.isArray(proj.tech_icons) && proj.tech_icons.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {proj.tech_icons.slice(0, 6).map((t, i) => (
                            <span
                              key={i}
                              className="rounded-md bg-black/[0.05] px-2 py-0.5 text-[10px] font-medium text-[#5c6168] dark:bg-white/[0.07] dark:text-zinc-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#5c6168] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0e0e0e] dark:text-zinc-500 dark:group-hover:text-white" />
                </motion.button>
              ))}
              {technical.length === 0 && (
                <p className="py-10 text-center text-sm text-[#5c6168] dark:text-zinc-400">
                  {t('projects.techEmpty')}
                </p>
              )}
            </div>
          </section>

          {/* Digital Projects Grid */}
          <section id="digital" className="mt-24 scroll-mt-28">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#5c6168] dark:text-zinc-400">
              {tx(sections.projects_digital?.eyebrow, 'projects.digitalEyebrow')}
            </p>
            <TypewriterHeading
              text={tx(sections.projects_digital?.title, 'projects.digitalTitle')}
              className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] text-[#0e0e0e] md:text-5xl dark:text-white"
            />
            <p className="mt-3 max-w-xl text-sm text-[#5c6168] dark:text-zinc-400">
              {tx(sections.projects_digital?.subtitle, 'projects.digitalSubtitle')}
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {digital.map((proj, idx) => (
                <motion.button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.06, duration: 0.45 }}
                  className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white text-left shadow-sm transition-all hover:border-black/25 hover:shadow-lg dark:border-white/10 dark:bg-[#141518] dark:hover:border-white/25"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/10">
                    {proj.thumbnail_url ? (
                      <img
                        src={proj.thumbnail_url}
                        alt={proj.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#191b20] to-[#0e1013] text-zinc-500">
                        <Layers className="h-10 w-10" />
                      </div>
                    )}
                    <span className="pointer-events-none absolute right-4 top-2 font-display text-7xl font-bold text-white/15">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl font-bold text-[#0e0e0e] dark:text-white">
                        {proj.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5c6168] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-zinc-400" />
                    </div>
                    <p className="mt-2 text-sm text-[#5c6168] dark:text-zinc-400">
                      {proj.summary}
                    </p>
                  </div>
                </motion.button>
              ))}
              {digital.length === 0 && (
                <p className="col-span-full py-10 text-center text-sm text-[#5c6168] dark:text-zinc-400">
                  {t('projects.digitalEmpty')}
                </p>
              )}
            </div>
          </section>

          {/* Bottom CTA Banner */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mt-24 flex flex-col items-start justify-between gap-6 rounded-3xl border border-black/10 bg-[#0e0e0e] p-8 text-white md:flex-row md:items-center md:p-12 dark:border-white/15 dark:bg-[#141518]"
          >
            <div>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-zinc-400">
                {tx(sections.projects_cta?.eyebrow, 'projects.ctaEyebrow')}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
                {tx(sections.projects_cta?.title, 'projects.ctaTitle')}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b0c0e] transition-opacity hover:opacity-90"
            >
              {t('nav.hireMe')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.section>
        </div>
      </main>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  )
}
