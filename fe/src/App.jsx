import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import ProtectedRoute from './components/admin/ProtectedRoute'
import AdminLayout from './components/admin/AdminLayout'

// Public Pages
import Home from './pages/Home'
import Projects from './pages/Projects'

// Admin Pages
import AdminLogin from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import SiteSettings from './pages/admin/SiteSettings'
import SectionCopy from './pages/admin/SectionCopy'
import AboutManager from './pages/admin/AboutManager'
import ProjectsManager from './pages/admin/ProjectsManager'
import CapabilitiesManager from './pages/admin/CapabilitiesManager'
import ToolsManager from './pages/admin/ToolsManager'
import AwardsManager from './pages/admin/AwardsManager'
import TrainingsManager from './pages/admin/TrainingsManager'
import LanyardManager from './pages/admin/LanyardManager'
import MessagesInbox from './pages/admin/MessagesInbox'
import AccountSettings from './pages/admin/AccountSettings'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <BrowserRouter>
            <Routes>
              {/* Public Routes (No Login Required) */}
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />

              {/* Admin Auth */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* Protected Master CMS Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="site-settings" element={<SiteSettings />} />
                <Route path="sections" element={<SectionCopy />} />
                <Route path="about" element={<AboutManager />} />
                <Route path="projects" element={<ProjectsManager />} />
                <Route path="capabilities" element={<CapabilitiesManager />} />
                <Route path="tools" element={<ToolsManager />} />
                <Route path="awards" element={<AwardsManager />} />
                <Route path="trainings" element={<TrainingsManager />} />
                <Route path="lanyard" element={<LanyardManager />} />
                <Route path="messages" element={<MessagesInbox />} />
                <Route path="account" element={<AccountSettings />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
