import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Download, Mail } from 'lucide-react'
import { getResumeDownloadUrl } from '../../api/publicApi'
import { useLanguage } from '../../context/LanguageContext'
import ContactLanyard from './ContactLanyard'

const GithubIcon = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
)

const LinkedinIcon = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
)

export default function ContactSection({ section, profile, onOpenContact }) {
  const { t, tx } = useLanguage()
  const contactCards = [
    {
      idx: '#1',
      label: 'EMAIL',
      value: profile?.email || 'hello@example.com',
      href: profile?.email ? `mailto:${profile.email}` : '#',
      icon: Mail,
    },
    {
      idx: '#2',
      label: 'GITHUB',
      value: profile?.github_url ? profile.github_url.replace(/^https?:\/\//, '') : 'github.com/username',
      href: profile?.github_url || '#',
      icon: GithubIcon,
    },
    {
      idx: '#3',
      label: 'LINKEDIN',
      value: profile?.linkedin_url ? profile.linkedin_url.replace(/^https?:\/\//, '') : 'linkedin.com/in/username',
      href: profile?.linkedin_url || '#',
      icon: LinkedinIcon,
    },
  ]

  return (
    <section
      id="contact"
      className="relative bg-[#eef4fc] py-24 transition-colors duration-300 md:py-32 dark:bg-[#070b14]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left column: headline + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <p className="font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#5c6168] dark:text-zinc-400">
              {tx(section?.eyebrow, 'contact.eyebrow')}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-[#0e0e0e] md:text-5xl dark:text-white">
              {tx(section?.title, 'contact.title')}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#5c6168] dark:text-zinc-400">
              {tx(section?.subtitle, 'contact.subtitle')}
            </p>
            {profile?.availability_text && (
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[#767b82] dark:text-zinc-500">
                {tx(profile.availability_text)}
              </p>
            )}

            <a
              href={getResumeDownloadUrl()}
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#1d63dc] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_10px_28px_rgba(29,99,220,0.34)] transition-all hover:bg-[#1552be] hover:shadow-[0_12px_34px_rgba(37,99,235,0.48)] dark:bg-[#2563eb] dark:hover:bg-[#3b82f6]"
            >
              <Download className="h-4 w-4" />
              {t('contact.downloadResume')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Middle column: Interactive Swinging Photo Lanyard */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-3"
          >
            <ContactLanyard profile={profile} />
          </motion.div>

          {/* Right column: 3 numbered contact cards + Send Message button */}
          <div className="space-y-3 lg:col-span-5">
            {contactCards.map((card, i) => {
              const Icon = card.icon
              return (
                <motion.a
                  key={card.idx}
                  href={card.href}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-blue-900/10 bg-white p-5 transition-all hover:border-[#1d63dc]/35 hover:shadow-[0_8px_24px_rgba(29,99,220,0.12)] dark:border-sky-400/15 dark:bg-[#0e1627] dark:hover:border-sky-400/35 dark:hover:bg-[#131e33]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono-label text-[11px] font-medium text-[#767b82] dark:text-zinc-500">
                      {card.idx}
                    </span>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#f5f6f7] text-[#0e0e0e] dark:border-white/10 dark:bg-[#1a1c22] dark:text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#767b82] dark:text-zinc-500">
                        {card.label}
                      </p>
                      <p className="truncate text-sm font-medium text-[#0e0e0e] dark:text-white">
                        {card.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5c6168] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0e0e0e] dark:text-zinc-500 dark:group-hover:text-white" />
                </motion.a>
              )
            })}

            <button
              type="button"
              onClick={onOpenContact}
              className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#1d63dc]/25 bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0b162c] transition-all hover:border-[#1d63dc] hover:bg-[#1d63dc] hover:text-white dark:border-sky-400/25 dark:bg-[#0e1627] dark:text-[#f0f6ff] dark:hover:bg-[#2563eb] dark:hover:text-white"
            >
              {t('contact.sendMessage')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
