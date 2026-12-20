'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useContent } from './content-provider'
import { completeIntro, useIntroComplete } from './intro-state'

const INTRO_DURATION_MS = 2200
// Shorter on phones: people there are usually one tap away from leaving.
const PHONE_INTRO_DURATION_MS = 1400
const REDUCED_INTRO_DURATION_MS = 300
const FALLBACK_GRACE_MS = 600

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function IntroLoader() {
  const { site } = useContent()
  const reduceMotion = useReducedMotion()
  const { data: complete } = useIntroComplete()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (complete) return

    const isPhone = window.matchMedia('(max-width: 767px)').matches
    const duration = reduceMotion ? REDUCED_INTRO_DURATION_MS : isPhone ? PHONE_INTRO_DURATION_MS : INTRO_DURATION_MS
    const startedAt = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      setCount(Math.round(easeInOutCubic(progress) * 100))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        completeIntro()
      }
    }

    frame = requestAnimationFrame(tick)

    // Safety net: browsers pause animation frames in background tabs and in
    // battery-saver mode. A plain timer still fires there, so the intro can
    // never stay stuck in front of the page.
    const fallbackId = window.setTimeout(() => {
      setCount(100)
      completeIntro()
    }, duration + FALLBACK_GRACE_MS)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(fallbackId)
    }
  }, [complete, reduceMotion])

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          key="intro"
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[60] flex flex-col justify-between overflow-hidden bg-background p-5 md:p-10"
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span>{site.name}</span>
            <span>Portfolio</span>
          </div>

          <span
            aria-hidden="true"
            className="text-gradient block text-center font-display text-[34vw] leading-none tabular-nums"
          >
            {count}
          </span>

          <div className="h-px w-full bg-border">
            <div
              className="gradient-fill h-px origin-left"
              style={{ transform: `scaleX(${count / 100})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
