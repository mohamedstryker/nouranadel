'use client'

import { motion, useReducedMotion, useSpring } from 'framer-motion'
import { useRef, type PointerEvent, type ReactNode } from 'react'

type MagneticButtonProps = {
  href: string
  children: ReactNode
  /** "solid" is the filled gradient button, used for the single main action in a section. */
  variant?: 'outline' | 'solid'
  /** Extra layout classes, for example "w-full sm:w-auto". */
  className?: string
}

export function MagneticButton({ href, children, variant = 'outline', className = '' }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduceMotion = useReducedMotion()
  const x = useSpring(0, { stiffness: 250, damping: 18, mass: 0.4 })
  const y = useSpring(0, { stiffness: 250, damping: 18, mass: 0.4 })
  const isSolid = variant === 'solid'

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    // The pull towards the cursor only makes sense with a mouse.
    if (reduceMotion || event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.3)
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.3)
  }

  const resetPosition = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      data-cursor="hover"
      className={`group relative inline-flex min-h-12 items-center justify-center overflow-hidden whitespace-nowrap rounded-full border px-6 py-3 text-center font-mono text-sm uppercase tracking-[0.16em] md:px-7 md:tracking-[0.18em] ${
        isSolid ? 'gradient-fill border-transparent font-semibold text-background' : 'border-foreground'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 ${
          isSolid ? 'bg-foreground' : 'gradient-fill'
        }`}
      />
      <span
        className={`relative ${
          isSolid ? '' : 'transition-colors duration-300 group-hover:text-background group-focus-visible:text-background'
        }`}
      >
        {children}
      </span>
    </motion.a>
  )
}
