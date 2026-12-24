import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      className={`group relative flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-[#0e0e0e] transition-all duration-300 hover:bg-black/[0.09] dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.14] ${className}`}
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
      ) : (
        <Moon className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-12" />
      )}
    </button>
  )
}
