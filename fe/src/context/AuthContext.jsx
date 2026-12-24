import { createContext, useContext, useEffect, useState } from 'react'
import { adminLogin, adminLogout } from '../api/adminApi'
import { supabase } from '../api/supabaseClient'

const AuthContext = createContext(null)

const mapUser = (u) =>
  u
    ? {
        id: u.id,
        email: u.email,
        name: u.user_metadata?.name || 'Admin VRITA',
      }
    : null

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(mapUser(data?.session?.user))
      setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(mapUser(session?.user))
      setLoading(false)
    })

    return () => {
      listener?.subscription?.unsubscribe()
    }
  }, [])

  const login = async (credentials) => {
    const data = await adminLogin(credentials)
    setUser(data.user)
    return data
  }

  const logout = async () => {
    await adminLogout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
