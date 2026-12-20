'use client'

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'

/**
 * Words start dimmed and brighten as you scroll. The dimmed state is 0.5, not
 * lower, so the paragraph still passes WCAG AA contrast (about 5:1 on the page
 * background) before, during and after the effect.
 */
const DIMMED_OPACITY = 0.5

type WordRevealProps = {
  text: string
  className?: string
}

export function WordReveal({ text, className }: WordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word key={`${word}-${index}`} word={word} index={index} total={words.length} progress={scrollYProgress} />
      ))}
    </p>
  )
}

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const reduceMotion = useReducedMotion()
  const opacity = useTransform(progress, [index / total, (index + 1) / total], reduceMotion ? [1, 1] : [DIMMED_OPACITY, 1])

  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>
      {index < total - 1 ? ' ' : null}
    </>
  )
}
