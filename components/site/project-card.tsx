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
      className="group flex w-full flex-col gap-4 text-left"
    >
      {/* The cover keeps its own proportions: nothing is cropped. Decorative
          here, since the link's label already names the project. */}
      <span
        className={`relative block overflow-hidden rounded-3xl ${
          isSlot ? 'border-2 border-dashed border-lime/60' : 'border border-foreground/15 bg-surface'
        }`}
      >
        <Image
          src={project.image}
          alt=""
          width={1600}
          height={1200}
          loading={index < 2 ? 'eager' : 'lazy'}
          sizes="(min-width: 1280px) 620px, (min-width: 768px) 50vw, 100vw"
          className={`block w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
            isSlot ? 'aspect-[4/3] object-cover' : 'h-auto'
          }`}
        />
      </span>

      <span className="flex flex-col gap-3 px-1">
        <span className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {project.category && <span className="max-w-full truncate">{project.category}</span>}
          {project.category && project.year && <span aria-hidden="true">·</span>}
          {project.year && <span>{project.year}</span>}
          {isSlot && <SlotTag>Slot — add your project</SlotTag>}
        </span>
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
