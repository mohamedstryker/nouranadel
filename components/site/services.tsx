'use client'

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import Image from 'next/image'
import { useState, type PointerEvent } from 'react'
import { DESKTOP_POINTER_QUERY, useMediaQuery } from '@/lib/hooks'
import { isSlotImage } from '@/lib/portfolio-data'
import { useContent } from './content-provider'
import { SECTION_BODY_GAP, SECTION_GUTTER, SECTION_PADDING, SectionHeading } from './section-heading'

export function Services() {
  const { services } = useContent()
  const reduceMotion = useReducedMotion()
  const isDesktopPointer = useMediaQuery(DESKTOP_POINTER_QUERY)
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const pointerX = useMotionValue(-400)
  const pointerY = useMotionValue(-400)
  const previewX = useSpring(pointerX, { stiffness: 300, damping: 30, mass: 0.6 })
  const previewY = useSpring(pointerY, { stiffness: 300, damping: 30, mass: 0.6 })

  // The floating preview only exists for services that have a real image,
  // and only where there is a mouse to follow.
  const previewService = hoveredIndex === null ? null : services[hoveredIndex]
  const showPreview = isDesktopPointer && previewService !== null && !isSlotImage(previewService.image)

  const handlePointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (!isDesktopPointer) return
    pointerX.set(event.clientX + 24)
    pointerY.set(event.clientY + 24)
  }

  return (
    <section id="services" aria-labelledby="services-title" className={`${SECTION_GUTTER} ${SECTION_PADDING}`}>
      <div className="mx-auto max-w-7xl">
        <SectionHeading label="Services" id="services-title">
          What I <span className="text-outline">do</span>
        </SectionHeading>

        {/* Accordion: each heading is a real <button>, so Tab, Enter and Space work out of the box. */}
        <ul className={`${SECTION_BODY_GAP} border-b border-foreground/20`} onPointerMove={handlePointerMove}>
          {services.map((service, index) => {
            const isOpen = openIndex === index
            const panelId = `service-panel-${index}`
            const buttonId = `service-button-${index}`
            const hasImage = !isSlotImage(service.image)

            return (
              <li key={index} className="border-t border-foreground/20">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    onPointerEnter={() => setHoveredIndex(index)}
                    onPointerLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(index)}
                    onBlur={() => setHoveredIndex(null)}
                    data-cursor="hover"
                    className="group flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left md:gap-6 md:py-8"
                  >
                    <span
                      className={`min-w-0 break-words font-display text-[clamp(2rem,7vw,6.5rem)] uppercase leading-[0.9] tracking-[-0.03em] transition-colors duration-300 ${
                        isOpen ? 'text-gradient pb-[0.06em]' : 'text-foreground group-hover:text-pink'
                      }`}
                    >
                      {service.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-full border border-foreground/30 font-mono text-2xl leading-none transition-[transform,border-color] duration-300 group-hover:rotate-90 group-hover:border-pink md:size-12 md:text-3xl"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className={`grid gap-6 pb-8 md:gap-8 md:pb-10 ${hasImage ? 'md:grid-cols-2' : ''}`}>
                        {hasImage && (
                          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-foreground/20">
                            <Image
                              src={service.image}
                              alt=""
                              fill
                              sizes="(min-width: 768px) 45vw, 90vw"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="flex flex-col justify-between gap-6 md:gap-8">
                          <p className="max-w-prose text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                            {service.description}
                          </p>
                          <ul aria-label={`${service.title} deliverables`} className="flex flex-wrap content-start gap-2">
                            {service.deliverables.map((deliverable, deliverableIndex) => (
                              <li
                                key={deliverableIndex}
                                className="rounded-full border border-foreground/40 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em]"
                              >
                                {deliverable}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>

      {showPreview && previewService && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 h-56 w-72 overflow-hidden rounded-2xl border-2 border-foreground"
          style={{ x: previewX, y: previewY }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Image
            key={previewService.image}
            src={previewService.image}
            alt=""
            fill
            sizes="288px"
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 font-display text-lg uppercase text-foreground backdrop-blur-sm">
            {previewService.title}
          </span>
        </motion.div>
      )}
    </section>
  )
}
