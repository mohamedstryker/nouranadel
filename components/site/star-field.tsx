'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { DESKTOP_POINTER_QUERY, useMediaQuery } from '@/lib/hooks'

// `extra` sparkles are hidden on small screens (see .sparkle-extra in globals.css).
const SPARKLES = [
  { top: '12%', left: '8%', size: 18, delay: '0s', extra: false },
  { top: '28%', left: '92%', size: 26, delay: '1.1s', extra: true },
  { top: '46%', left: '4%', size: 14, delay: '2.3s', extra: true },
  { top: '63%', left: '88%', size: 20, delay: '0.6s', extra: false },
  { top: '80%', left: '14%', size: 24, delay: '1.8s', extra: true },
  { top: '92%', left: '70%', size: 16, delay: '2.9s', extra: false },
]

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-full">
      <path
        fill="currentColor"
        d="M12 0C12.6 7.4 16.6 11.4 24 12C16.6 12.6 12.6 16.6 12 24C11.4 16.6 7.4 12.6 0 12C7.4 11.4 11.4 7.4 12 0Z"
      />
    </svg>
  )
}

export function StarField() {
  const reduceMotion = useReducedMotion()
  const isDesktopPointer = useMediaQuery(DESKTOP_POINTER_QUERY)
  // Scroll parallax runs on desktop only; phones and reduced motion get a still sky.
  const parallax = isDesktopPointer && !reduceMotion

  const { scrollY } = useScroll()
  const farLayerY = useTransform(scrollY, [0, 6000], [0, -900])
  const nearLayerY = useTransform(scrollY, [0, 6000], [0, -2200])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Very faint blurred light behind every section, so the page is never flat black. */}
      <span className="ambient-glow ambient-glow-violet" />
      <span className="ambient-glow ambient-glow-pink" />
      <motion.div className="star-layer-far absolute inset-0" style={parallax ? { y: farLayerY } : undefined} />
      <motion.div
        className="star-layer-near absolute inset-x-0 -top-[20%] h-[140%]"
        style={parallax ? { y: nearLayerY } : undefined}
      />
      <span className="shooting-star" />
      {SPARKLES.map((sparkle) => (
        <span
          key={sparkle.top}
          className={`animate-twinkle absolute text-lime ${sparkle.extra ? 'sparkle-extra' : ''}`}
          style={{
            top: sparkle.top,
            left: sparkle.left,
            width: sparkle.size,
            height: sparkle.size,
            animationDelay: sparkle.delay,
          }}
        >
          <SparkleIcon />
        </span>
      ))}
    </div>
  )
}
