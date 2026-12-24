import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Lock } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import ThemeToggle from '../../components/common/ThemeToggle'

export default function AdminLogin() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Email atau password salah.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#e9eaec] px-4 py-12 dark:bg-[#0b0c0e]">
      <div className="fixed right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-8 shadow-xl dark:border-white/12 dark:bg-[#141518]">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0e0e0e] text-white dark:bg-white dark:text-[#0b0c0e]">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-[#0e0e0e] dark:text-white">
              Admin Login
            </h1>
            <p className="text-xs text-[#5c6168] dark:text-zinc-400">
              Masuk untuk mengelola foto & konten portofolio
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
              Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="admin@vrita.local"
              className="w-full rounded-xl border border-black/12 bg-[#f5f6f7] px-3.5 py-2.5 text-sm text-[#0e0e0e] outline-none focus:border-black/40 dark:border-white/12 dark:bg-[#0e1013] dark:text-white dark:focus:border-white/40"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
              Password
            </label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="w-full rounded-xl border border-black/12 bg-[#f5f6f7] px-3.5 py-2.5 text-sm text-[#0e0e0e] outline-none focus:border-black/40 dark:border-white/12 dark:bg-[#0e1013] dark:text-white dark:focus:border-white/40"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#0e0e0e] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-opacity hover:opacity-85 disabled:opacity-50 dark:bg-white dark:text-[#0b0c0e]"
          >
            {loading ? 'Masuk...' : 'Masuk ke Admin Panel'}
          </button>
        </form>

        <div className="mt-6 border-t border-black/8 pt-4 text-center dark:border-white/10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#5c6168] hover:text-[#0e0e0e] dark:text-zinc-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Portofolio
          </Link>
        </div>
      </div>
    </div>
  )
}
