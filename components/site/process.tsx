'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, type CSSProperties } from 'react'
import { useContent } from './content-provider'
import { useMediaQuery } from '@/lib/hooks'
import { SECTION_GUTTER, SECTION_PADDING, SectionHeading } from './section-heading'

// Each step is 55vw wide on the pinned track, and gets 80vh of scrolling.
const STEP_WIDTH_VW = 55
const SCROLL_PER_STEP_VH = 80

// Must match the `pin:` variant defined in app/globals.css.
const PIN_QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'

/**
 * Desktop: the section pins and the steps travel sideways as you scroll.
 * Phones and reduced motion: a numbered list you read top to bottom. Each row
 * is the step number on the left and its title and text on the right, so all
 * four titles share one left edge. The layout switch is pure CSS (the `pin:`
 * variant), so there is no jump when the page hydrates.
 */
export function Process() {
  const { processSteps } = useContent()
  const sectionRef = useRef<HTMLElement>(null)
  const pinned = useMediaQuery(PIN_QUERY)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })

  // How far the track slides so the last step ends up in view, as a share of
  // the track's own width. Works for any number of steps set in the dashboard.
  const trackWidthVw = processSteps.length * STEP_WIDTH_VW
  const travel = trackWidthVw > 100 ? ((trackWidthVw - 100) / trackWidthVw) * 100 : 0
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${travel.toFixed(2)}%`])

  if (processSteps.length === 0) return null

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-title"
      className={`relative ${SECTION_PADDING} pin:h-(--process-height) pin:py-0`}
      style={{ '--process-height': `${Math.max(processSteps.length * SCROLL_PER_STEP_VH, 100)}vh` } as CSSProperties}
    >
      <div className="pin:sticky pin:top-0 pin:flex pin:h-svh pin:flex-col pin:justify-center pin:overflow-hidden pin:pb-6 pin:pt-24">
        <SectionHeading label="Process" id="process-title" className={SECTION_GUTTER}>
          How it <span className="text-outline">unfolds</span>
        </SectionHeading>

        <motion.ol
          className={`mt-10 ${SECTION_GUTTER} grid lg:grid-cols-2 lg:gap-x-16 pin:mt-10 pin:flex pin:w-max pin:gap-0 pin:px-0`}
          style={pinned ? { x } : undefined}
        >
          {processSteps.map((step, index) => (
            <li
              key={index}
              className="grid grid-cols-[4rem_1fr] items-baseline gap-x-4 border-t border-foreground/20 py-6 last:border-b sm:grid-cols-[5.5rem_1fr] pin:flex pin:w-[55vw] pin:shrink-0 pin:flex-col pin:items-stretch pin:justify-between pin:gap-8 pin:border-y-0 pin:px-10 pin:py-0"
            >
              <span
                aria-hidden="true"
                className="text-gradient font-display text-5xl leading-none sm:text-6xl pin:text-[clamp(6rem,min(16vw,26svh),15rem)]"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-[clamp(1.75rem,5vw,4.5rem)] uppercase leading-none tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground pin:mt-4">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </motion.ol>

        <div aria-hidden="true" className="mx-10 mt-10 hidden h-px bg-border pin:block">
          <motion.div className="gradient-fill h-px origin-left" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  )
}
