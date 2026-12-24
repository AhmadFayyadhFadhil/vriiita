import { useEffect, useRef, useState } from 'react'

export function useTypewriter(text = '', start = false, speed = 42) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const hasPlayedOnce = useRef(false)

  useEffect(() => {
    if (!text) {
      setDisplayed('')
      setDone(true)
      return
    }
    if (!start) {
      setDisplayed('')
      setDone(false)
      return
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || hasPlayedOnce.current) {
      // Update immediately when language switches after the heading has already animated in
      setDisplayed(text)
      setDone(true)
      return
    }

    hasPlayedOnce.current = true
    let i = 0
    setDisplayed('')
    setDone(false)
    const timer = setInterval(() => {
      i += 1
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(timer)
        setDone(true)
      }
    }, speed)

    return () => clearInterval(timer)
  }, [text, start, speed])

  return { displayed, done }
}
