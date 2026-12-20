'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useMediaQuery } from '@/lib/hooks'

const DOT_SIZE = 12
const HOVER_SIZE = 56
const VIEW_SIZE = 96

const VIEW_LABEL = 'view'

export function CustomCursor() {
  const hasFinePointer = useMediaQuery('(pointer: fine) and (min-width: 768px)')
  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)
  const x = useSpring(pointerX, { stiffness: 700, damping: 45, mass: 0.4 })
  const y = useSpring(pointerY, { stiffness: 700, damping: 45, mass: 0.4 })
  const [cursorTarget, setCursorTarget] = useState<string | null>(null)

  useEffect(() => {
    if (!hasFinePointer) return
    document.body.classList.add('has-custom-cursor')

    const handlePointerMove = (event: PointerEvent) => {
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
    }
    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor]') : null
      setCursorTarget(target?.dataset.cursor ?? null)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerover', handlePointerOver)
    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerover', handlePointerOver)
    }
  }, [hasFinePointer, pointerX, pointerY])

  if (!hasFinePointer) return null

  const isView = cursorTarget === VIEW_LABEL
  const isHover = cursorTarget === 'hover' || isView
  const size = isView ? VIEW_SIZE : isHover ? HOVER_SIZE : DOT_SIZE

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground mix-blend-difference"
      style={{ x, y }}
      animate={{ width: size, height: size }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      {isView && (
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-background">View</span>
      )}
    </motion.div>
  )
}
