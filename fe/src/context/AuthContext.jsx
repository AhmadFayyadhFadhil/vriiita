import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { adminLogin, adminLogout, adminMe } from '../api/adminApi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem('vrita_admin_token')
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }
    try {
      const data = await adminMe()
      setUser(data.user)
    } catch {
      localStorage.removeItem('vrita_admin_token')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const login = async (credentials) => {
    const data = await adminLogin(credentials)
    localStorage.setItem('vrita_admin_token', data.token)
    setUser(data.user)
    return data
  }

  const logout = async () => {
    try {
      await adminLogout()
    } catch {
      // ignore
    } finally {
      localStorage.removeItem('vrita_admin_token')
      setUser(null)
    }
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
