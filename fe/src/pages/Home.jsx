import { useEffect, useState } from 'react'
import { fetchPortfolio } from '../api/publicApi'
import { useTheme } from '../context/ThemeContext'
import Navbar from '../components/common/Navbar'
import SupportBadge from '../components/common/SupportBadge'
import ContactModal from '../components/common/ContactModal'
import HeroSection from '../components/sections/HeroSection'
import WorkGallerySection from '../components/sections/WorkGallerySection'
import CapabilitiesSection from '../components/sections/CapabilitiesSection'
import AboutSection from '../components/sections/AboutSection'
import AwardsSection from '../components/sections/AwardsSection'
import TrainingsSection from '../components/sections/TrainingsSection'
import ContactSection from '../components/sections/ContactSection'
import ProjectDetailModal from '../components/projects/ProjectDetailModal'

const CACHE_KEY = 'vrita_portfolio_cache'

const readCache = () => {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export default function Home() {
  // Stale-while-revalidate: render cached data instantly (0 ms) on refresh
  const [data, setData] = useState(readCache)
  const [loading, setLoading] = useState(() => !readCache())
  const [contactOpen, setContactOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const { applyDefaultTheme } = useTheme()

  useEffect(() => {
    let mounted = true
    fetchPortfolio()
      .then((res) => {
        if (!mounted) return
        setData(res)
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(res))
        } catch {
          // ignore storage quota errors
        }
        if (res?.profile?.default_theme) applyDefaultTheme(res.profile.default_theme)
        if (res?.profile?.display_name) document.title = `${res.profile.display_name} — Portfolio`
      })
      .catch(() => {
        // fallback renders cached or empty state
      })
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [applyDefaultTheme])

  const sections = data?.sections || {}
  const profile = data?.profile || {}

  return (
    <div className="min-h-screen bg-[#eef4fc] text-[#0b162c] transition-colors duration-300 dark:bg-[#070b14] dark:text-[#f0f6ff]">
      <Navbar profile={profile} onOpenContact={() => setContactOpen(true)} />
      {!loading && <SupportBadge profile={profile} />}

      <main>
        <HeroSection profile={profile} />
        <WorkGallerySection
          section={sections.work}
          projects={data?.featured_projects || []}
          onSelectProject={setSelectedProject}
        />
        <CapabilitiesSection
          section={sections.capabilities}
          capabilities={data?.capabilities || []}
          tools={data?.tools || []}
        />
        <AboutSection section={sections.about} profile={profile} />
        <AwardsSection
          section={sections.awards}
          awards={data?.awards || []}
          photos={data?.award_photos || []}
        />
        <TrainingsSection section={sections.trainings} trainings={data?.trainings || []} />
        <ContactSection
          section={sections.contact}
          profile={profile}
          onOpenContact={() => setContactOpen(true)}
        />
      </main>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  )
}
