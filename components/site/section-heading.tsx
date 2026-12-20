import type { ReactNode } from 'react'
import { SectionLabel } from './section-label'

/**
 * Shared spacing for every section, so the page keeps one rhythm:
 *
 *   SECTION_PADDING   space above and below a section
 *   SECTION_GUTTER    left and right page margin (the nav uses the same value)
 *   SECTION_BODY_GAP  space between a section's heading and its content
 */
export const SECTION_PADDING = 'py-20 md:py-28 lg:py-36'
export const SECTION_GUTTER = 'px-5 md:px-10'
export const SECTION_BODY_GAP = 'mt-10 md:mt-14'

type SectionHeadingProps = {
  /** Small label above the title, for example "About". */
  label: string
  /** id used by the section's aria-labelledby. */
  id: string
  children: ReactNode
  className?: string
}

/** The small label and big title at the top of every section. */
export function SectionHeading({ label, id, children, className = '' }: SectionHeadingProps) {
  return (
    <div className={className}>
      <SectionLabel>{label}</SectionLabel>
      <h2
        id={id}
        className="mt-4 text-balance font-display text-[clamp(2.25rem,6vw,5.5rem)] uppercase leading-[0.92] tracking-[-0.03em] md:mt-6"
      >
        {children}
      </h2>
    </div>
  )
}
