'use client'

import { useState } from 'react'
import { CaseStudySheet } from '@/components/iced/case-study-sheet'
import { SectionHeading } from '@/components/iced/section-heading'
import { Turntable } from '@/components/iced/turntable'
import { type Project, projects } from '@/lib/portfolio-data'

export function Setlist() {
  const [activeSlug, setActiveSlug] = useState(projects[0].slug)
  const [openProject, setOpenProject] = useState<Project | null>(null)
  const activeProject = projects.find((project) => project.slug === activeSlug) ?? projects[0]

  return (
    <section id="setlist" className="border-b border-line">
      <div className="mx-auto grid max-w-[90rem] gap-16 px-6 py-24 md:px-10 lg:grid-cols-12 lg:py-32">
        <div className="flex flex-col gap-12 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeading eyebrow="Side A — Selected work" title="The setlist" />
          <Turntable image={activeProject.image} alt={`${activeProject.title} cover artwork`} />
        </div>

        <ol className="border-t border-line lg:col-span-7">
          {projects.map((project, index) => {
            const isActive = project.slug === activeSlug

            return (
              <li key={project.slug} className="border-b border-line">
                <button
                  type="button"
                  onMouseEnter={() => setActiveSlug(project.slug)}
                  onFocus={() => setActiveSlug(project.slug)}
                  onClick={() => setOpenProject(project)}
                  aria-label={`Open ${project.title} case study`}
                  className="group flex w-full items-baseline gap-4 py-6 text-left md:gap-8"
                >
                  <span className="w-8 shrink-0 text-xs text-muted tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex-1 font-display text-[clamp(2.5rem,6vw,5rem)] leading-none uppercase transition-colors ${
                      isActive ? 'text-accent' : 'text-foreground group-hover:text-accent'
                    }`}
                  >
                    {project.title}
                  </span>
                  <span className="hidden text-xs tracking-[0.2em] text-muted uppercase md:block">
                    {project.category}
                  </span>
                  <span className="text-xs text-muted tabular-nums">{project.year}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <CaseStudySheet project={openProject} onClose={() => setOpenProject(null)} />
    </section>
  )
}
