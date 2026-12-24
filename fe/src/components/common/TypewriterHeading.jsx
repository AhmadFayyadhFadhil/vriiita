import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { useTypewriter } from '../../hooks/useTypewriter'

export default function TypewriterHeading({
  text = '',
  className = '',
  as: Tag = 'h2',
  speed = 40,
  showCursor = true,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const { displayed } = useTypewriter(text, inView, speed)

  return (
    <Tag ref={ref} className={className}>
      <span>{inView ? displayed : text}</span>
      {showCursor && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[0.88em] w-[3px] translate-y-[0.06em] rounded-full bg-[#1d63dc] align-baseline animate-cursor-blink dark:bg-[#60a5fa]"
        />
      )}
    </Tag>
  )
}
