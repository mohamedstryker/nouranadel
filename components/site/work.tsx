'use client'

import { useContent } from './content-provider'
import { SECTION_BODY_GAP, SECTION_GUTTER, SECTION_PADDING, SectionHeading } from './section-heading'
import { WorkGrid } from './work-grid'

export function Work() {
  const { projects } = useContent()

  // No projects yet: hide the section rather than show an empty grid.
  if (projects.length === 0) return null

  return (
    <section id="work" aria-labelledby="work-title" className={`${SECTION_GUTTER} ${SECTION_PADDING}`}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <SectionHeading label="Selected work" id="work-title">
            Recent <span className="text-outline">cuts</span>
          </SectionHeading>
          <p className="max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
            Select a project to open its case study: brief, role and full-size images.
          </p>
        </div>

        <div className={SECTION_BODY_GAP}>
          <WorkGrid projects={projects} />
        </div>
      </div>
    </section>
  )
}
