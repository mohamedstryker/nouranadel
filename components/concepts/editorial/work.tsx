'use client'

import Image from 'next/image'
import { useState } from 'react'
import { CaseStudyDialog } from '@/components/concepts/case-study-dialog'
import { projects, type Project } from '@/lib/portfolio-data'

const figureSpans = [
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-5',
  'md:col-span-7',
  'md:col-span-6',
  'md:col-span-6',
]

export function EditorialWork() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <section id="work" className="border-t border-line px-5 py-24 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
        <h2 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.85]">Selected work</h2>
        <p className="max-w-xs font-body text-sm text-muted">Nine projects. Select a figure to read its case study.</p>
      </div>

      <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-12">
        {projects.map((project, index) => (
          <li key={project.slug} className={figureSpans[index]}>
            <figure className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Open case study: ${project.title}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden border border-line bg-surface text-left"
              >
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="flex items-baseline justify-between gap-4 font-body text-xs uppercase tracking-[0.12em]">
                <span className="font-display text-3xl normal-case tracking-normal">{project.title}</span>
                <span className="text-muted">
                  Fig. {index + 1} — {project.category}, {project.year}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <CaseStudyDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
