import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#e9eaec] dark:bg-[#0b0c0e]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-black/15 border-t-[#0e0e0e] dark:border-white/15 dark:border-t-white" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}
