'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { isTestimonialSlot } from '@/lib/portfolio-data'
import { useContent } from './content-provider'
import { SECTION_GUTTER, SECTION_PADDING, SectionHeading } from './section-heading'
import { SlotTag } from './slot-tag'

const STICKER_STYLES = [
  'bg-lime text-background',
  'bg-pink text-background',
  'bg-surface text-foreground border-2 border-foreground',
  'bg-violet text-foreground',
]

const SLOT_STYLE = 'bg-surface text-foreground border-2 border-dashed border-lime/70'

const DISMISS_OFFSET_PX = 120
const DISMISS_VELOCITY = 700

export function Testimonials() {
  const { testimonials } = useContent()
  const [order, setOrder] = useState(() => testimonials.map((_, index) => index))
  const reduceMotion = useReducedMotion()

  // Nothing to show: hide the whole section rather than an empty frame.
  if (testimonials.length === 0) return null

  const topTestimonial = testimonials[order[0]]
  const hasSeveral = testimonials.length > 1

  const sendTopToBack = () => {
    setOrder((current) => [...current.slice(1), current[0]])
  }

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className={`${SECTION_GUTTER} ${SECTION_PADDING}`}>
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center md:gap-14">
        <div>
          <SectionHeading label="Kind words" id="testimonials-title">
            What clients <span className="text-gradient">say</span>
          </SectionHeading>
          {hasSeveral && (
            <>
              <button
                type="button"
                onClick={sendTopToBack}
                data-cursor="hover"
                className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-foreground px-6 font-mono text-sm uppercase tracking-[0.16em] transition-colors hover:bg-foreground hover:text-background md:mt-10"
              >
                Next testimonial
                <span aria-hidden="true">→</span>
              </button>
              <p className="sr-only" aria-live="polite">
                {isTestimonialSlot(topTestimonial)
                  ? `Showing empty testimonial slot ${order[0] + 1} of ${testimonials.length}`
                  : `Showing testimonial from ${topTestimonial.name}`}
              </p>
            </>
          )}
        </div>

        {/* Every card shares one grid cell, so the stack is as tall as the longest quote. */}
        <div className="mx-auto grid w-full max-w-md px-2 pb-10 md:px-0">
          {order.map((testimonialIndex, position) => {
            const testimonial = testimonials[testimonialIndex]
            const isTop = position === 0
            const isSlot = isTestimonialSlot(testimonial)

            return (
              <motion.article
                key={testimonialIndex}
                aria-hidden={!isTop}
                drag={isTop && hasSeveral ? 'x' : false}
                dragConstraints={{ left: -320, right: 320 }}
                dragElastic={0.5}
                dragSnapToOrigin
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > DISMISS_OFFSET_PX || Math.abs(info.velocity.x) > DISMISS_VELOCITY) {
                    sendTopToBack()
                  }
                }}
                animate={{
                  y: position * 16,
                  scale: 1 - position * 0.05,
                  rotate: reduceMotion ? 0 : position === 0 ? -2 : position % 2 === 1 ? 3 : -3,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                style={{ zIndex: order.length - position }}
                className={`col-start-1 row-start-1 flex min-h-[18rem] touch-pan-y flex-col justify-between gap-8 p-6 md:min-h-[20rem] md:gap-10 md:p-9 ${
                  isTop && hasSeveral ? 'cursor-grab active:cursor-grabbing' : ''
                } ${isSlot ? SLOT_STYLE : STICKER_STYLES[testimonialIndex % STICKER_STYLES.length]}`}
              >
                {isSlot ? (
                  <>
                    <div>
                      <SlotTag>Slot — testimonial {testimonialIndex + 1}</SlotTag>
                      <p className="mt-5 text-pretty text-lg leading-relaxed md:text-xl">
                        A real client quote goes here. Two or three sentences about what it was like to work with Nouran.
                      </p>
                    </div>
                    <p className="text-sm leading-snug text-muted-foreground">
                      <span className="block font-semibold text-foreground">Client name</span>
                      <span className="block">Role, Company</span>
                    </p>
                  </>
                ) : (
                  <>
                    <blockquote>
                      <p className="text-pretty font-display text-xl leading-snug md:text-2xl">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                    </blockquote>
                    <p className="text-sm leading-snug">
                      <span className="block font-semibold">{testimonial.name}</span>
                      <span className="block">{testimonial.role}</span>
                    </p>
                  </>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
