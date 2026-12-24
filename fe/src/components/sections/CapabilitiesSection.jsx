import { motion } from 'framer-motion'
import {
  Briefcase,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Layout,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react'
import TypewriterHeading from '../common/TypewriterHeading'
import { useLanguage } from '../../context/LanguageContext'

const ICON_MAP = {
  code: Code2,
  briefcase: Briefcase,
  palette: Palette,
  cpu: Cpu,
  database: Database,
  globe: Globe,
  layers: Layers,
  layout: Layout,
  pen: PenTool,
  shield: ShieldCheck,
  sparkles: Sparkles,
  terminal: Terminal,
}

export default function CapabilitiesSection({ section, capabilities = [], tools = [] }) {
  const { tx } = useLanguage()
  return (
    <section
      id="capabilities"
      className="relative bg-[#eef4fc] py-24 transition-colors duration-300 md:py-32 dark:bg-[#070b14]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: intro + 3-col tool icon grid */}
          <div className="lg:col-span-5">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#5c6168] dark:text-zinc-400">
              {tx(section?.eyebrow, 'capabilities.eyebrow')}
            </p>
            <TypewriterHeading
              text={tx(section?.title, 'capabilities.title')}
              className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] text-[#0e0e0e] md:text-5xl dark:text-white"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#5c6168] dark:text-zinc-400">
              {tx(section?.subtitle, 'capabilities.subtitle')}
            </p>

            {/* 3/4-Column Compact Rounded Square Tools Grid */}
            <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-4">
              {tools.map((tool, idx) => {
                const FallbackIcon = ICON_MAP[tool.icon_key] || Code2
                return (
                  <motion.div
                    key={tool.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: idx * 0.035, duration: 0.4 }}
                    whileHover={{ y: -4, scale: 1.03 }}
                    className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-blue-900/10 bg-white p-2.5 text-center shadow-sm transition-all hover:border-[#1d63dc]/40 hover:shadow-[0_8px_24px_rgba(29,99,220,0.14)] dark:border-sky-400/15 dark:bg-[#0e1627] dark:hover:border-sky-400/40 dark:hover:bg-[#131e33]"
                  >
                    {tool.icon_url ? (
                      <img
                        src={tool.icon_url}
                        alt={tool.name}
                        className="h-9 w-9 rounded-lg object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <FallbackIcon className="h-6 w-6 text-[#0e0e0e] transition-transform duration-300 group-hover:scale-110 dark:text-zinc-200" />
                    )}
                    <span className="line-clamp-1 text-[10px] font-medium tracking-wide text-[#5c6168] dark:text-zinc-400">
                      {tool.name}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Right column: tall numbered cards (01, 02...) */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {capabilities.map((cap, idx) => {
              const Icon = ICON_MAP[cap.icon_name] || Code2
              const skills = Array.isArray(cap.skills) ? cap.skills : []
              return (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative overflow-hidden rounded-3xl border border-blue-900/10 bg-white p-7 shadow-sm transition-all hover:border-[#1d63dc]/35 md:p-9 dark:border-sky-400/15 dark:bg-[#0e1627] dark:hover:border-sky-400/35"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-[#f5f6f7] text-[#0e0e0e] dark:border-white/12 dark:bg-[#1a1c22] dark:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono-label text-[11px] tracking-[0.22em] text-[#767b82] dark:text-zinc-500">
                          {cap.number_label || String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#0e0e0e] md:text-xl dark:text-white">
                          {tx(cap.title)}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#5c6168] dark:text-zinc-400">
                    {tx(cap.description)}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="rounded-full border border-black/10 bg-[#f2f3f5] px-3 py-1.5 text-[11px] font-medium text-[#0e0e0e] transition-colors hover:border-black/25 dark:border-white/10 dark:bg-[#0e1013] dark:text-zinc-300 dark:hover:border-white/25"
                      >
                        {tx(skill)}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
