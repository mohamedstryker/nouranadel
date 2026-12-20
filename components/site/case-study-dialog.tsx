'use client'

import Image from 'next/image'
import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react'
import { isSlotImage, type Project, type ProjectImage } from '@/lib/portfolio-data'
import { SlotTag } from './slot-tag'

type CaseStudyDialogProps = {
  projects: Project[]
  activeSlug: string | null
  onClose: () => void
  onNavigate: (slug: string) => void
}

/** Lets Cmd/Ctrl/middle-click open the link normally; plain clicks stay in the modal. */
function isPlainClick(event: MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

export function CaseStudyDialog({ projects, activeSlug, onClose, onNavigate }: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  const index = projects.findIndex((project) => project.slug === activeSlug)
  const project = index >= 0 ? projects[index] : null
  const previous = project ? projects[(index - 1 + projects.length) % projects.length] : null
  const next = project ? projects[(index + 1) % projects.length] : null

  // The native <dialog> gives us the focus trap, Escape to close, an inert page
  // behind it and focus returning to the card that opened it.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  // Each time a project is shown, start at the top and move focus to its title
  // so keyboard and screen-reader users know the content changed.
  useEffect(() => {
    if (!activeSlug) return
    dialogRef.current?.scrollTo({ top: 0 })
    titleRef.current?.focus({ preventScroll: true })
  }, [activeSlug])

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === 'ArrowLeft' && previous) onNavigate(previous.slug)
    if (event.key === 'ArrowRight' && next) onNavigate(next.slug)
  }

  const handleProjectLink = (event: MouseEvent, slug: string) => {
    if (!isPlainClick(event)) return
    event.preventDefault()
    onNavigate(slug)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-title"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="case-study fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background p-0 text-foreground"
    >
      {project && previous && next && (
        <div key={project.slug} className="case-study-content">
          <div className="sticky top-0 z-10 border-b border-foreground/15 bg-background/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
                Project {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground px-5 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:bg-foreground hover:text-background"
              >
                Close
                <span aria-hidden="true">✕</span>
              </button>
            </div>
          </div>

          <article className="mx-auto max-w-6xl px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16">
            <header>
              <p className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
                {isSlotImage(project.image) && <SlotTag>Slot — not filled in yet</SlotTag>}
              </p>
              <h2
                id="case-study-title"
                ref={titleRef}
                tabIndex={-1}
                className="mt-4 text-balance break-words font-display text-[clamp(2.5rem,9vw,7.5rem)] uppercase leading-[0.9] tracking-[-0.04em] focus:outline-none"
              >
                {project.title}
              </h2>
              {project.behance && (
                <a
                  href={project.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-lime px-5 font-mono text-xs uppercase tracking-[0.18em] text-background transition-opacity hover:opacity-90"
                >
                  View on Behance
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </header>

            <CaseStudyFigure
              className="mt-10 md:mt-14"
              image={{ src: project.image, alt: project.imageAlt }}
              fallbackAlt={`${project.title} cover image`}
              slotLabel={`Cover image — public/work/${project.slug}/cover.jpg`}
              eager
            />

            <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-12">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:col-span-4 md:grid-cols-1 md:content-start">
                <CaseStudyFact label="Client" value={project.client} />
                <CaseStudyFact label="Role" value={project.role} />
                <CaseStudyFact label="Year" value={project.year} />
                <CaseStudyFact label="Category" value={project.category} />
              </dl>

              <div className="space-y-10 md:col-span-8">
                <section aria-labelledby="case-study-brief">
                  <h3 id="case-study-brief" className="font-mono text-xs uppercase tracking-[0.25em] text-lime">
                    Brief
                  </h3>
                  <p className="mt-4 max-w-prose text-pretty text-lg leading-relaxed md:text-xl">{project.brief}</p>
                </section>

                {project.challenge && (
                  <section aria-labelledby="case-study-challenge">
                    <h3 id="case-study-challenge" className="font-mono text-xs uppercase tracking-[0.25em] text-lime">
                      Challenge
                    </h3>
                    <p className="mt-4 max-w-prose text-pretty text-base leading-relaxed text-muted-foreground">
                      {project.challenge}
                    </p>
                  </section>
                )}

                {project.result && (
                  <section aria-labelledby="case-study-result">
                    <h3 id="case-study-result" className="font-mono text-xs uppercase tracking-[0.25em] text-lime">
                      Outcome
                    </h3>
                    <p className="mt-4 max-w-prose text-pretty text-base leading-relaxed text-muted-foreground">
                      {project.result}
                    </p>
                  </section>
                )}

                {project.tags.length > 0 && (
                  <ul aria-label="Disciplines" className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-foreground/40 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {project.gallery.length > 0 && (
              <div className="mt-14 space-y-5 md:mt-20 md:space-y-8">
                {project.gallery.map((item, itemIndex) => {
                  const label = item.alt || `${project.title}, item ${itemIndex + 1} of ${project.gallery.length}`
                  if (item.kind === 'video') return <CaseStudyVideo key={`${item.src}-${itemIndex}`} src={item.src} label={label} />
                  if (item.kind === 'embed') return <CaseStudyEmbed key={`${item.src}-${itemIndex}`} src={item.src} label={label} />
                  return (
                    <CaseStudyFigure
                      key={`${item.src}-${itemIndex}`}
                      image={item}
                      fallbackAlt={label}
                      slotLabel={`Gallery image ${itemIndex + 1} — public/work/${project.slug}/${String(itemIndex + 1).padStart(2, '0')}.jpg`}
                    />
                  )
                })}
              </div>
            )}

            <nav aria-label="More projects" className="mt-16 grid gap-4 border-t border-foreground/15 pt-8 sm:grid-cols-2 md:mt-24">
              <a
                href={`?project=${previous.slug}`}
                onClick={(event) => handleProjectLink(event, previous.slug)}
                className="group flex min-w-0 flex-col gap-3 rounded-2xl border border-foreground/20 p-5 transition-colors hover:border-pink md:p-6"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <span aria-hidden="true">← </span>Previous project
                </span>
                <span className="truncate font-display text-2xl uppercase leading-none tracking-[-0.02em] transition-colors group-hover:text-pink md:text-4xl">
                  {previous.title}
                </span>
              </a>
              <a
                href={`?project=${next.slug}`}
                onClick={(event) => handleProjectLink(event, next.slug)}
                className="group flex min-w-0 flex-col gap-3 rounded-2xl border border-foreground/20 p-5 transition-colors hover:border-pink sm:items-end sm:text-right md:p-6"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Next project<span aria-hidden="true"> →</span>
                </span>
                <span className="max-w-full truncate font-display text-2xl uppercase leading-none tracking-[-0.02em] transition-colors group-hover:text-pink md:text-4xl">
                  {next.title}
                </span>
              </a>
            </nav>
          </article>
        </div>
      )}
    </dialog>
  )
}

function CaseStudyFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="font-mono text-xs uppercase tracking-[0.25em] text-lime">{label}</dt>
      <dd className="mt-2 break-words text-base leading-snug">{value || '—'}</dd>
    </div>
  )
}

function CaseStudyFigure({
  image,
  fallbackAlt,
  slotLabel,
  eager = false,
  className = '',
}: {
  image: ProjectImage
  fallbackAlt: string
  slotLabel: string
  eager?: boolean
  className?: string
}) {
  const isSlot = isSlotImage(image.src)

  return (
    <figure
      className={`relative overflow-hidden rounded-2xl bg-surface md:rounded-3xl ${
        isSlot ? 'border-2 border-dashed border-lime/70' : 'border border-foreground/15'
      } ${className}`}
    >
      {/* width/height only reserve space; h-auto lets a real image keep its own proportions. */}
      <Image
        src={image.src}
        alt={isSlot ? `Empty slot: ${slotLabel}` : image.alt || fallbackAlt}
        width={1600}
        height={1200}
        sizes="(min-width: 1152px) 1072px, 100vw"
        loading={eager ? 'eager' : 'lazy'}
        className={isSlot ? 'aspect-[4/3] w-full object-cover md:aspect-[16/9]' : 'h-auto w-full'}
      />
      {isSlot && (
        <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-3 p-4 md:p-6">
          <SlotTag />
          <span className="rounded-full bg-background/90 px-3 py-1 font-mono text-xs text-foreground">{slotLabel}</span>
        </figcaption>
      )}
    </figure>
  )
}

/** An uploaded video file. It keeps its own proportions, like the images. */
function CaseStudyVideo({ src, label }: { src: string; label: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-foreground/15 bg-black md:rounded-3xl">
      {/* "#t=0.1" makes browsers show the first frame instead of a black box. */}
      <video
        src={`${src}#t=0.1`}
        controls
        playsInline
        preload="metadata"
        aria-label={label}
        className="block h-auto max-h-[85vh] w-full"
      />
    </figure>
  )
}

/** A YouTube or Vimeo video. Loads only when it scrolls near the screen. */
function CaseStudyEmbed({ src, label }: { src: string; label: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-foreground/15 bg-black md:rounded-3xl">
      <iframe
        src={src}
        title={label}
        loading="lazy"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="block aspect-video w-full"
      />
    </figure>
  )
}
