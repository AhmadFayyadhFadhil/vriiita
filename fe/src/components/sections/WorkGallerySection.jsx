import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from 'lucide-react'
import TypewriterHeading from '../common/TypewriterHeading'
import ContourBg from '../common/ContourBg'
import { useLanguage } from '../../context/LanguageContext'

export default function WorkGallerySection({ section, projects = [], onSelectProject }) {
  const { t, tx } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const pointerStartX = useRef(0)
  const pointerStartTime = useRef(0)
  const didDrag = useRef(false)
  const items = projects.length > 0 ? projects : []

  useEffect(() => {
    if (activeIndex >= items.length && items.length > 0) {
      setActiveIndex(0)
    }
  }, [items.length, activeIndex])

  const prev = () => {
    if (items.length <= 1) return
    setActiveIndex((i) => (i - 1 + items.length) % items.length)
  }

  const next = () => {
    if (items.length <= 1) return
    setActiveIndex((i) => (i + 1) % items.length)
  }

  const getOffset = (idx) => {
    const total = items.length
    if (total === 0) return 0
    let diff = idx - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  const handlePointerDown = (e) => {
    if (items.length <= 1) return
    setIsDragging(true)
    pointerStartX.current = e.clientX
    pointerStartTime.current = performance.now()
    didDrag.current = false
    setDragOffset(0)
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    const dx = e.clientX - pointerStartX.current
    if (Math.abs(dx) > 8 && !didDrag.current) {
      didDrag.current = true
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId)
      } catch {
        // ignore
      }
    }
    if (didDrag.current) {
      // Soft rubber-band damping so dragging feels heavy & luxurious
      setDragOffset(dx * 0.85)
    }
  }

  const handlePointerEnd = () => {
    if (!isDragging) return
    setIsDragging(false)
    const elapsed = Math.max(1, performance.now() - pointerStartTime.current)
    const velocity = dragOffset / elapsed // px/ms

    if (dragOffset < -55 || velocity < -0.35) {
      next()
    } else if (dragOffset > 55 || velocity > 0.35) {
      prev()
    }
    setDragOffset(0)
  }

  const activeProject = items[activeIndex]
  // Normalize drag offset into fractional slide progress for smooth live 3D interpolation
  const dragProgress = Math.max(-1.2, Math.min(1.2, dragOffset / 340))

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#f5f9ff] py-24 transition-colors duration-300 md:py-32 dark:bg-[#0a101d]"
    >
      <ContourBg className="opacity-70" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#5c6168] dark:text-zinc-400">
              {tx(section?.eyebrow, 'work.eyebrow')}
            </p>
            <TypewriterHeading
              text={tx(section?.title, 'work.title')}
              className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] text-[#0e0e0e] md:text-5xl dark:text-white"
            />
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5c6168] dark:text-zinc-400">
              {tx(section?.subtitle, 'work.subtitle')}
            </p>
          </div>

          <Link
            to="/projects"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1d63dc] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_8px_24px_rgba(29,99,220,0.32)] transition-all hover:bg-[#1552be] hover:shadow-[0_10px_30px_rgba(37,99,235,0.45)] dark:bg-[#2563eb] dark:hover:bg-[#3b82f6]"
          >
            {tx(section?.cta_label, 'work.cta')}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Smooth Draggable 3D Coverflow Carousel */}
        {items.length > 0 ? (
          <div className="mt-16">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              className={`relative mx-auto flex h-[280px] items-center justify-center select-none sm:h-[340px] md:h-[400px] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              style={{ perspective: '1300px', touchAction: 'pan-y' }}
            >
              {items.map((project, idx) => {
                const rawOffset = getOffset(idx)
                const effective = rawOffset + dragProgress
                const abs = Math.abs(effective)
                if (abs > 2.4) return null

                const isCenter = rawOffset === 0
                const translateX = effective * (abs <= 1 ? 56 : 56 + (abs - 1) * 32)
                const scale = Math.max(0.62, 1 - abs * 0.2)
                const rotateY = Math.max(-28, Math.min(28, effective * -17))
                const opacity = Math.max(0.18, 1 - abs * 0.46)
                const zIndex = Math.round(30 - abs * 10)

                return (
                  <motion.div
                    key={project.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      if (didDrag.current) return
                      if (isCenter) onSelectProject?.(project)
                      else setActiveIndex(idx)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        if (isCenter) onSelectProject?.(project)
                        else setActiveIndex(idx)
                      }
                    }}
                    animate={{
                      x: `${translateX}%`,
                      scale,
                      rotateY,
                      opacity,
                    }}
                    transition={
                      isDragging
                        ? { type: 'tween', duration: 0.04, ease: 'linear' }
                        : { type: 'spring', stiffness: 210, damping: 26, mass: 0.9 }
                    }
                    style={{
                      zIndex,
                      transformStyle: 'preserve-3d',
                      willChange: 'transform, opacity',
                    }}
                    className={`group absolute h-[240px] w-[82%] max-w-[680px] overflow-hidden rounded-3xl border bg-white text-left shadow-2xl sm:h-[300px] md:h-[360px] dark:bg-[#16181d] ${
                      isCenter
                        ? 'border-black/15 dark:border-sky-400/25'
                        : 'border-black/10 dark:border-white/10'
                    }`}
                  >
                    {project.thumbnail_url ? (
                      <img
                        src={project.thumbnail_url}
                        alt={project.title}
                        draggable="false"
                        className={`pointer-events-none h-full w-full object-cover transition-transform duration-700 ${
                          isCenter ? 'group-hover:scale-105' : 'grayscale-[35%]'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#11244d] via-[#0c1730] to-[#080f1f] p-8 text-white">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-sky-300/80">
                            {project.framework_badge || project.category}
                          </span>
                          <Layers className="h-5 w-5 text-sky-300/50" />
                        </div>
                        <div>
                          <span className="font-display text-6xl font-bold text-white/10">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <p className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">
                            {project.title}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Subtle sheen */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    {isCenter && project.framework_badge && (
                      <div className="pointer-events-none absolute right-4 top-4 rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                        {project.framework_badge}
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>

            {/* Carousel Controls & Active Project Details */}
            <div className="mt-10 flex flex-col items-center text-center">
              <div className="mb-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous project"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#0e0e0e] transition-all hover:bg-[#1d63dc] hover:text-white dark:border-sky-400/20 dark:bg-[#0e1627] dark:text-white dark:hover:bg-[#2563eb]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? 'w-7 bg-[#1d63dc] dark:bg-[#60a5fa]'
                          : 'w-1.5 bg-blue-950/20 hover:bg-blue-950/40 dark:bg-sky-200/20 dark:hover:bg-sky-200/40'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next project"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#0e0e0e] transition-all hover:bg-[#1d63dc] hover:text-white dark:border-sky-400/20 dark:bg-[#0e1627] dark:text-white dark:hover:bg-[#2563eb]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeProject && (
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-2xl"
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0e0e0e] md:text-3xl dark:text-white">
                      {activeProject.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5c6168] dark:text-zinc-400">
                      {activeProject.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProject?.(activeProject)}
                      className="group mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0e0e0e] transition-opacity hover:opacity-75 dark:text-white"
                    >
                      {t('work.viewProject')}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-dashed border-black/15 p-12 text-center text-sm text-[#5c6168] dark:border-white/15 dark:text-zinc-400">
            {t('work.empty')}
          </div>
        )}
      </div>
    </section>
  )
}
