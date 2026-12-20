'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import type { Project } from '@/lib/portfolio-data'

type CaseStudyDialogProps = {
  project: Project | null
  onClose: () => void
}

export function CaseStudyDialog({ project, onClose }: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="case-study-title"
      className="m-auto max-h-[90dvh] w-[min(92vw,58rem)] overflow-y-auto border-2 border-line bg-background p-0 text-foreground"
    >
      {project && (
        <article className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] bg-surface">
            <Image
              src={project.image}
              alt={`${project.title} cover artwork`}
              fill
              sizes="(min-width: 768px) 29rem, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-6 p-6 md:p-10">
            <header className="flex flex-col gap-2">
              <p className="font-body text-xs uppercase tracking-[0.2em] text-muted">
                {project.category} — {project.year}
              </p>
              <h2 id="case-study-title" className="font-display text-5xl uppercase leading-[0.9]">
                {project.title}
              </h2>
              <p className="font-body text-sm text-muted">{project.client}</p>
            </header>

            <p className="font-body leading-relaxed">{project.summary}</p>

            <div className="flex flex-col gap-4 font-body text-sm leading-relaxed">
              <p>
                <span className="font-medium">Challenge. </span>
                {project.challenge}
              </p>
              <p>
                <span className="font-medium">Result. </span>
                {project.result}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2 font-body text-xs uppercase tracking-[0.12em]">
              {project.tags.map((tag) => (
                <li key={tag} className="border border-line px-3 py-1">
                  {tag}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="mt-auto self-start border-2 border-line bg-foreground px-6 py-3 font-body text-sm uppercase tracking-[0.15em] text-background hover:bg-accent hover:text-foreground"
            >
              Close
            </button>
          </div>
        </article>
      )}
    </dialog>
  )
}
