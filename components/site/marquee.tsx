'use client'

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from 'framer-motion'
import { useRef } from 'react'
import { useOnScreen } from '@/lib/hooks'
import { useContent } from './content-provider'

const BASE_SPEED_PERCENT_PER_S = 4
const SCROLL_BOOST = 0.002

/**
 * Decorative ticker. The same services are listed properly in the Services
 * section, so this strip is hidden from assistive technology. It stands still
 * with reduced motion and stops updating while it is off screen.
 */
export function Marquee() {
  const { marqueeWords } = useContent()
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const onScreen = useOnScreen(ref)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 40, stiffness: 260 })
  const trackOffset = useMotionValue(0)
  const x = useTransform(trackOffset, (value) => `${value}%`)

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !onScreen) return
    const speed = BASE_SPEED_PERCENT_PER_S + Math.abs(smoothVelocity.get()) * SCROLL_BOOST
    trackOffset.set(wrap(-50, 0, trackOffset.get() - (speed * delta) / 1000))
  })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative -rotate-2 overflow-hidden border-y border-foreground/20 bg-surface py-6 md:py-10"
    >
      <motion.div className="flex w-max" style={{ x }}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {marqueeWords.map((word, index) => (
              <li key={`${copy}-${word}`} className="flex items-center whitespace-nowrap px-6">
                <span
                  className={`font-display text-[clamp(2.5rem,9vw,9rem)] uppercase leading-none tracking-tight ${
                    index % 2 === 0 ? 'text-gradient' : 'text-outline'
                  }`}
                >
                  {word}
                </span>
                <span className="px-6 font-mono text-[clamp(1rem,3vw,3rem)] text-lime">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  )
}
