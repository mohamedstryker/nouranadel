'use client'

import { animate, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

type AnimatedCounterProps = {
  to: number
  suffix?: string
}

/**
 * Counts up to `to` the first time it scrolls into view.
 *
 * The real value is what is rendered in the HTML, so the number is correct
 * with JavaScript off, for search engines, in screenshots, with reduced
 * motion and if the observer never fires. The count-up is only an
 * enhancement layered on top; it can never leave the stat sitting at 0.
 */
export function AnimatedCounter({ to, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()
  const finalText = `${to}${suffix}`

  useEffect(() => {
    const element = ref.current
    if (!element || reduceMotion || typeof IntersectionObserver === 'undefined') return

    let controls: ReturnType<typeof animate> | undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        controls = animate(0, to, {
          duration: 1.6,
          ease: 'easeOut',
          onUpdate: (value) => {
            element.textContent = `${Math.round(value)}${suffix}`
          },
          onComplete: () => {
            element.textContent = finalText
          },
        })
      },
      { threshold: 0.2 },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      controls?.stop()
      // Whatever interrupted the animation, leave the true value behind.
      element.textContent = finalText
    }
  }, [to, suffix, finalText, reduceMotion])

  return (
    <>
      <span className="sr-only">{finalText}</span>
      {/* No tabular-nums here: the display font swaps in a different-looking set
          of digits for it, which made "120+" look unlike "45" and "9". */}
      <span ref={ref} aria-hidden="true" className="inline-block">
        {finalText}
      </span>
    </>
  )
}
