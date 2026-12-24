import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { BadgeCheck, Sparkles } from 'lucide-react'

const BASE_STRAP_LENGTH = 92

export default function ContactLanyard({ profile, previewOverride = null }) {
  const cfg = previewOverride || profile?.lanyard || {}
  const enabled = cfg.enabled !== false

  const photo =
    previewOverride?.photo_url !== undefined
      ? previewOverride.photo_url
      : profile?.lanyard_photo_url || profile?.avatar_url || profile?.hero_image_url

  const strapText = cfg.strap_text || profile?.display_name || 'VRITA'
  const badgeLabel = cfg.badge_label || 'ID PASS'
  const cardName = cfg.name || profile?.display_name || profile?.full_name || 'VRITA'
  const cardSubtitle = cfg.subtitle || profile?.location || 'Indonesia'
  const cardCode = cfg.code || '#001'
  const showVerified = cfg.show_verified !== false

  // Real elastic spring physics for natural pendulum & stretchy strap
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const cardX = useSpring(rawX, { stiffness: 150, damping: 11, mass: 1.05 })
  const cardY = useSpring(rawY, { stiffness: 170, damping: 12, mass: 0.95 })

  // Dynamic strap length stretches smoothly when pulled down or sideways
  const strapLength = useTransform([cardX, cardY], ([cx, cy]) =>
    Math.max(46, Math.hypot(cx, BASE_STRAP_LENGTH + cy))
  )

  // Dynamic strap angle pivots smoothly from the fixed top anchor ring
  const strapRotate = useTransform([cardX, cardY], ([cx, cy]) =>
    -(Math.atan2(cx, BASE_STRAP_LENGTH + cy) * 180) / Math.PI
  )

  // Card tilts slightly more dynamically as it swings
  const cardRotate = useTransform([cardX, cardY], ([cx, cy]) => {
    const angle = -(Math.atan2(cx, BASE_STRAP_LENGTH + cy) * 180) / Math.PI
    return angle * 1.15
  })

  // Gentle rubber-band thinning effect when stretched really far
  const strapScaleX = useTransform(strapLength, [46, BASE_STRAP_LENGTH, 220], [1.14, 1, 0.78])

  const isDragging = useRef(false)

  // Subtle ambient sway when idle
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let rafId
    const start = performance.now()
    const loop = (now) => {
      if (!isDragging.current) {
        const t = (now - start) / 1000
        rawX.set(Math.sin(t * 1.15) * 9)
        rawY.set(Math.sin(t * 2.3) * 1.8)
      }
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [rawX, rawY])

  if (!enabled) return null

  return (
    <div className="relative flex min-h-[430px] w-full flex-col items-center justify-start pt-2 select-none">
      {/* Fixed top anchor ring */}
      <div className="relative z-20 h-3.5 w-3.5 rounded-full border-2 border-sky-300/75 bg-[#0e1627] shadow-[0_0_14px_rgba(96,165,250,0.55)]" />

      {/* Elastic Stretching Lanyard Strap anchored at (center, 0) */}
      <motion.div
        style={{
          height: strapLength,
          rotate: strapRotate,
          scaleX: strapScaleX,
          transformOrigin: 'top center',
        }}
        className="pointer-events-none absolute top-[14px] z-10 flex w-7 items-center justify-center overflow-hidden rounded-b-sm border-x border-sky-300/35 bg-gradient-to-b from-[#1552be] via-[#1d63dc] to-[#0f3d91] shadow-[0_8px_24px_rgba(29,99,220,0.45)]"
      >
        <div className="pointer-events-none absolute inset-y-0 left-1 w-px bg-white/15" />
        <div className="pointer-events-none absolute inset-y-0 right-1 w-px bg-white/15" />
        <span className="font-mono-label text-[8px] font-semibold uppercase tracking-[0.26em] text-white/80 [writing-mode:vertical-rl]">
          {strapText}
        </span>
      </motion.div>

      {/* Draggable / Flickable Clasp + ID Card attached to the end of the strap */}
      <motion.div
        style={{
          x: cardX,
          y: cardY,
          rotate: cardRotate,
          marginTop: `${BASE_STRAP_LENGTH - 8}px`,
          transformOrigin: 'top center',
          touchAction: 'none',
        }}
        onPointerDown={(e) => {
          isDragging.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!isDragging.current) return
          const nextX = Math.max(-130, Math.min(130, rawX.get() + e.movementX))
          const nextY = Math.max(-36, Math.min(135, rawY.get() + e.movementY))
          rawX.set(nextX)
          rawY.set(nextY)
        }}
        onPointerUp={() => {
          isDragging.current = false
          rawX.set(0)
          rawY.set(0)
        }}
        onPointerCancel={() => {
          isDragging.current = false
          rawX.set(0)
          rawY.set(0)
        }}
        whileTap={{ scale: 1.02 }}
        className="relative z-20 flex cursor-grab flex-col items-center active:cursor-grabbing"
      >
        {/* Silver Metal Clasp */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="h-2.5 w-8 rounded-sm border border-zinc-300/75 bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-600 shadow-sm" />
          <div className="h-4 w-2 rounded-b-full border border-zinc-300/60 bg-gradient-to-r from-zinc-400 via-zinc-100 to-zinc-500 shadow" />
        </div>

        {/* ID Card Badge */}
        <div className="relative -mt-1.5 w-[212px] overflow-hidden rounded-2xl border border-sky-300/30 bg-gradient-to-br from-[#102657] via-[#0b1730] to-[#070d1b] p-3.5 text-white shadow-[0_26px_60px_rgba(29,99,220,0.36),0_6px_14px_rgba(0,0,0,0.45)]">
          {/* Glossy diagonal sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-12 h-40 w-24 rotate-[26deg] bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />

          {/* Top slot + label */}
          <div className="mb-3 flex flex-col items-center gap-2">
            <div className="h-2 w-10 rounded-full border border-sky-200/30 bg-[#050912]" />
            <div className="flex w-full items-center justify-between px-0.5">
              <span className="font-mono-label text-[8px] uppercase tracking-[0.24em] text-sky-300/90">
                {badgeLabel}
              </span>
              <Sparkles className="h-3 w-3 text-sky-300/80" />
            </div>
          </div>

          {/* Photo Frame */}
          <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-sky-200/25 bg-[#091224]">
            {photo ? (
              <img
                src={photo}
                alt={cardName}
                draggable="false"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1d63dc]/35 to-[#0b152c] font-display text-5xl font-bold text-white/85">
                {cardName.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081020]/55 via-transparent to-transparent" />
          </div>

          {/* Name & Subtitle */}
          <div className="mt-3 text-center">
            <div className="flex items-center justify-center gap-1">
              <p className="truncate font-display text-sm font-bold uppercase tracking-wide text-white">
                {cardName}
              </p>
              {showVerified && <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-sky-400" />}
            </div>
            <p className="mt-0.5 truncate font-mono-label text-[9px] uppercase tracking-[0.18em] text-sky-200/70">
              {cardSubtitle}
            </p>
          </div>

          {/* Bottom Code */}
          {cardCode && (
            <div className="mt-3 border-t border-white/10 pt-2 text-center">
              <span className="font-mono-label text-[9px] tracking-[0.2em] text-sky-200/70">
                {cardCode}
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
