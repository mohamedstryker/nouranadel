'use client'

import Image from 'next/image'
import { useState } from 'react'
import { CaseStudyDialog } from '@/components/concepts/case-study-dialog'
import { projects, type Project } from '@/lib/portfolio-data'

export function RisoWork() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <section id="work" className="border-t-2 border-line px-5 py-24 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(4rem,12vw,11rem)] uppercase leading-[0.82]">
          Selected
          <br />
          work
        </h2>
        <p className="max-w-sm text-sm text-muted">
          Nine projects, screen-printed and pushed to the edge of the sheet. Open any one for its full case study.
        </p>
      </div>

      <ul className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.slug} className={index % 2 === 1 ? 'lg:translate-y-16' : undefined}>
            <article className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Open case study: ${project.title}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden border-2 border-line bg-surface text-left"
              >
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                  className="riso-img object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-3xl uppercase">{project.title}</h3>
                <span className="font-body text-xs text-muted">{project.year}</span>
              </div>
              <p className="font-body text-xs uppercase tracking-[0.15em] text-accent-2">{project.category}</p>
            </article>
          </li>
        ))}
      </ul>

      <CaseStudyDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
