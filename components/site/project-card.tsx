'use client'

import { motion, useReducedMotion, useSpring } from 'framer-motion'
import Image from 'next/image'
import type { MouseEvent, PointerEvent } from 'react'
import { isProjectSlot, type Project } from '@/lib/portfolio-data'
import { SlotTag } from './slot-tag'

const TILT_DEGREES = 8

type ProjectCardProps = {
  project: Project
  index: number
  onOpen: () => void
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const reduceMotion = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 180, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 180, damping: 18 })
  const isSlot = isProjectSlot(project)

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const relativeX = (event.clientX - rect.left) / rect.width - 0.5
    const relativeY = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(relativeX * TILT_DEGREES)
    rotateX.set(relativeY * -TILT_DEGREES)
  }

  const resetTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Cmd/Ctrl/middle-click keeps working: the link opens the case study in a new tab.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onOpen()
  }

  return (
    <motion.a
      href={`?project=${project.slug}`}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      data-cursor="view"
      aria-label={`View case study: ${project.title}, ${project.category}, ${project.year}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`group relative isolate flex min-h-72 w-full flex-col justify-between overflow-hidden rounded-3xl p-5 text-left md:p-6 ${
        isSlot ? 'border-2 border-dashed border-lime/60' : 'border border-foreground/15'
      }`}
    >
      {/* Decorative here: the link's label already names the project. */}
      <Image
        src={project.image}
        alt=""
        fill
        loading={index === 0 ? 'eager' : 'lazy'}
        sizes="(min-width: 1280px) 820px, (min-width: 1024px) 66vw, (min-width: 768px) 50vw, 100vw"
        className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/55 to-background/10"
      />

      <span className="flex flex-wrap items-start justify-between gap-2 font-mono text-xs uppercase tracking-[0.2em] text-foreground">
        <span className="max-w-full truncate rounded-full bg-background/85 px-3 py-1.5 backdrop-blur-md">{project.category}</span>
        <span className="rounded-full bg-background/85 px-3 py-1.5 backdrop-blur-md">{project.year}</span>
      </span>

      <span className="flex flex-col gap-3">
        {isSlot && <SlotTag className="self-start">Slot — add your project</SlotTag>}
        <span className="break-words font-display text-[clamp(1.75rem,4vw,3.25rem)] uppercase leading-[0.9] tracking-[-0.03em] text-foreground">
          {project.title}
        </span>
        <span className="flex items-center justify-between gap-3">
          <span className="min-w-0 truncate font-mono text-sm text-foreground/90">{project.client}</span>
          <span
            aria-hidden="true"
            className="shrink-0 rounded-full bg-lime px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-background transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:opacity-0 [@media(hover:none)]:opacity-100"
          >
            View
          </span>
        </span>
      </span>
    </motion.a>
  )
}
