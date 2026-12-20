'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * `reducedMotion="user"` makes every Framer Motion animation on the page follow
 * the visitor's "reduce motion" setting: movement, scaling and rotation are
 * applied instantly, while gentle opacity fades are kept.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
