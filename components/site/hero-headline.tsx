'use client'

import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { useEffect, useState } from 'react'
import { DESKTOP_POINTER_QUERY, useMediaQuery } from '@/lib/hooks'
import { useContent } from './content-provider'

const ROLE_INTERVAL_MS = 2600

export function HeroHeadline() {
  const { site } = useContent()
  const reduceMotion = useReducedMotion()
  const isDesktopPointer = useMediaQuery(DESKTOP_POINTER_QUERY)
  // Animating font weight re-lays out the whole headline every frame, so the
  // scroll-reactive effect only runs on desktop and never with reduced motion.
  const kinetic = isDesktopPointer && !reduceMotion

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 30, stiffness: 300 })
  const fontWeight = useTransform(smoothVelocity, [-3000, 0, 3000], [800, 400, 800])
  const skewX = useTransform(smoothVelocity, [-3000, 3000], [-6, 6])
  const counterSkewX = useTransform(skewX, (value) => -value)

  const [firstName, ...rest] = site.name.split(' ')
  const lastName = rest.join(' ')

  return (
    // Phones: the name is sized to span the full content width (capped by the
    // screen height so it also fits a phone held sideways).
    <h1 className="pointer-events-none relative z-20 select-none font-display text-[min(22.5vw,26svh)] uppercase leading-[0.8] tracking-[-0.05em] md:text-[clamp(3.5rem,16vw,18rem)]">
      <motion.span className="text-outline block" style={kinetic ? { fontWeight, skewX } : undefined}>
        {firstName}
      </motion.span>
      {/* w-fit keeps the gradient the width of the word, not the whole line. */}
      <motion.span className="text-gradient block w-fit" style={kinetic ? { fontWeight, skewX: counterSkewX } : undefined}>
        {lastName}
      </motion.span>
    </h1>
  )
}

/**
 * Cycles through the roles in the hero card.
 *
 * Every role sits in the same grid cell, so the box is always as tall as the
 * longest role (even when it wraps onto two lines) and nothing is clipped.
 */
export function RoleCycler() {
  const { site } = useContent()
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const roles = site.roles

  useEffect(() => {
    if (reduceMotion || paused || roles.length < 2) return
    const intervalId = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length)
    }, ROLE_INTERVAL_MS)
    return () => window.clearInterval(intervalId)
  }, [reduceMotion, paused, roles.length])

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      {/* Screen readers get the full list once instead of a constantly changing word. */}
      <p className="sr-only">{roles.join(', ')}</p>
      <p aria-hidden="true" className="grid">
        {roles.map((role, roleIndex) => (
          <span
            key={roleIndex}
            className={`text-gradient col-start-1 row-start-1 pb-[0.08em] font-display text-2xl uppercase leading-[1.1] text-balance transition-[opacity,transform] duration-500 ease-out md:text-3xl ${
              roleIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            {role}
          </span>
        ))}
      </p>
    </div>
  )
}
