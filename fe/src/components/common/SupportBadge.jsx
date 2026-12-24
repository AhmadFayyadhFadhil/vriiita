import { useState } from 'react'
import { Coffee } from 'lucide-react'
import { motion } from 'framer-motion'
import { incrementSupportCount } from '../../api/publicApi'

export default function SupportBadge({ profile }) {
  const [count, setCount] = useState(profile?.support_badge_count ?? 300)
  const [bumping, setBumping] = useState(false)

  if (!profile?.support_badge_enabled) return null

  const handleClick = async () => {
    setBumping(true)
    setCount((c) => c + 1)
    try {
      const res = await incrementSupportCount()
      if (typeof res?.count === 'number') setCount(res.count)
    } catch {
      // keep optimistic UI
    } finally {
      setTimeout(() => setBumping(false), 320)
    }
    if (profile?.support_badge_url) {
      window.open(profile.support_badge_url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ scale: 1.05, x: 2 }}
      whileTap={{ scale: 0.94 }}
      title={profile?.support_badge_label || 'Support'}
      className="fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#0e0e0e] shadow-lg backdrop-blur-md transition-colors hover:border-black/25 sm:flex dark:border-white/12 dark:bg-[#141518]/85 dark:text-white dark:hover:border-white/30"
    >
      <motion.span animate={bumping ? { rotate: [0, -18, 12, 0] } : {}} transition={{ duration: 0.35 }}>
        <Coffee className="h-3.5 w-3.5" />
      </motion.span>
      <span className="font-mono-label text-[11px]">{count}</span>
    </motion.button>
  )
}
