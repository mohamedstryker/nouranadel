'use client'

import { motion, useReducedMotion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { useCanRender3D, useOnScreen } from '@/lib/hooks'
import { useIntroComplete } from './intro-state'
import { RibbonFallback } from './ribbon-fallback'

// three.js is a large bundle: it is only requested once we know the device can
// run it, and never on phones, tablets or with reduced motion.
const RibbonCanvas = dynamic(() => import('./ribbon-canvas'), { ssr: false, loading: () => null })

export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null)
  const { data: introComplete } = useIntroComplete()
  const reduceMotion = useReducedMotion()
  const canRender3D = useCanRender3D(!reduceMotion)
  const onScreen = useOnScreen(stageRef)
  const [load3D, setLoad3D] = useState(false)

  // Wait for the browser to be idle so the 3D scene never competes with first paint.
  useEffect(() => {
    if (!canRender3D) {
      setLoad3D(false)
      return
    }
    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(() => setLoad3D(true), { timeout: 2000 })
      return () => window.cancelIdleCallback(idleId)
    }
    const timeoutId = setTimeout(() => setLoad3D(true), 600)
    return () => clearTimeout(timeoutId)
  }, [canRender3D])

  return (
    <motion.div
      ref={stageRef}
      aria-hidden="true"
      data-paused={!onScreen}
      // Kept to the right of the hero so it never sits behind the text card.
      className="hero-stage pointer-events-none absolute inset-y-0 right-0 z-0 w-full lg:pointer-events-auto lg:w-[60%]"
      initial={false}
      animate={introComplete ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.6, rotate: -30 }}
      transition={{ type: 'spring', stiffness: 60, damping: 16 }}
    >
      {load3D ? <RibbonCanvas paused={!onScreen} /> : <RibbonFallback hidden={canRender3D} />}
    </motion.div>
  )
}
