'use client'

import Image from 'next/image'
import { useState } from 'react'
import { CaseStudyDialog } from '@/components/concepts/case-study-dialog'
import { projects, type Project } from '@/lib/portfolio-data'

const cardSpans = [
  'md:col-span-4',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-4',
  'md:col-span-3',
  'md:col-span-3',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2',
]

export function TactileWork() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <section id="work" className="px-5 py-24 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium tracking-tight">Selected work</h2>
        <p className="max-w-sm text-muted">Nine projects, shaped by hand and built to be touched. Open any card for the story.</p>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-6">
        {projects.map((project, index) => (
          <li key={project.slug} className={cardSpans[index]}>
            <article className="clay flex h-full flex-col gap-4 rounded-[2.5rem] p-4">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Open case study: ${project.title}`}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-[2rem] text-left"
              >
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </button>
              <div className="flex items-baseline justify-between gap-4 px-3 pb-2">
                <h3 className="font-display text-2xl font-medium">{project.title}</h3>
                <p className="text-sm text-muted">
                  {project.category} · {project.year}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <CaseStudyDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
