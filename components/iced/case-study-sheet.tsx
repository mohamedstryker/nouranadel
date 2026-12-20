'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import type { Project } from '@/lib/portfolio-data'

type CaseStudySheetProps = {
  project: Project | null
  onClose: () => void
}

export function CaseStudySheet({ project, onClose }: CaseStudySheetProps) {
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
      className="m-auto max-h-[90dvh] w-[min(92vw,60rem)] overflow-y-auto border border-line bg-background p-0 text-foreground backdrop:bg-background/85"
    >
      {project && (
        <article className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] bg-surface md:aspect-auto">
            <Image
              src={project.image}
              alt={`${project.title} cover artwork`}
              fill
              sizes="(min-width: 768px) 30rem, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-6 p-8 md:p-10">
            <header className="flex flex-col gap-3">
              <p className="text-xs tracking-[0.25em] text-accent uppercase">
                {project.category} — {project.year}
              </p>
              <h2 id="case-study-title" className="font-display text-6xl leading-[0.85] uppercase">
                {project.title}
              </h2>
              <p className="text-muted">{project.client}</p>
            </header>

            <p className="leading-relaxed">{project.summary}</p>

            <dl className="flex flex-col gap-5 text-sm leading-relaxed">
              <div>
                <dt className="text-xs tracking-[0.2em] text-accent uppercase">Challenge</dt>
                <dd className="mt-1 text-muted">{project.challenge}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.2em] text-accent uppercase">Result</dt>
                <dd className="mt-1 text-muted">{project.result}</dd>
              </div>
            </dl>

            <ul className="flex flex-wrap gap-2 text-xs tracking-[0.15em] uppercase">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-line px-3 py-1">
                  {tag}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="mt-auto self-start rounded-full bg-accent px-8 py-3 font-display text-2xl text-background uppercase transition-opacity hover:opacity-90"
            >
              Close
            </button>
          </div>
        </article>
      )}
    </dialog>
  )
}
