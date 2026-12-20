'use client'

import Image from 'next/image'
import { useState } from 'react'
import { CaseStudyDialog } from '@/components/concepts/case-study-dialog'
import { projects, type Project } from '@/lib/portfolio-data'

export function KineticWork() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [previewSlug, setPreviewSlug] = useState(projects[0].slug)
  const preview = projects.find((project) => project.slug === previewSlug) ?? projects[0]

  return (
    <section id="work" className="px-5 py-28 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.9] tracking-tight">Work</h2>
        <p className="max-w-xs text-sm text-muted">Hover a title to preview it. Click to open the case study.</p>
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-12">
        <ul className="divide-y divide-line border-y border-line md:col-span-7">
          {projects.map((project) => (
            <li key={project.slug}>
              <button
                type="button"
                onMouseEnter={() => setPreviewSlug(project.slug)}
                onFocus={() => setPreviewSlug(project.slug)}
                onClick={() => setActiveProject(project)}
                className="group flex w-full items-baseline justify-between gap-6 py-5 text-left"
              >
                <span className="font-display text-[clamp(2rem,4.5vw,4rem)] font-bold leading-none tracking-tight transition-colors group-hover:text-accent">
                  {project.title}
                </span>
                <span className="shrink-0 text-sm text-muted">
                  {project.category} · {project.year}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="md:sticky md:top-28 md:col-span-5 md:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface">
            <Image
              key={preview.slug}
              src={preview.image}
              alt={`${preview.title} artwork`}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="rise object-cover"
            />
          </div>
          <p className="mt-4 font-display text-2xl font-semibold">{preview.client}</p>
        </div>
      </div>

      <CaseStudyDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
