'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Project } from '@/lib/portfolio-data'
import { CaseStudyDialog } from './case-study-dialog'
import { ProjectCard } from './project-card'

const PARAM = 'project'

function readSlugFromUrl() {
  return new URLSearchParams(window.location.search).get(PARAM)
}

function urlFor(slug: string | null) {
  const params = new URLSearchParams(window.location.search)
  if (slug) params.set(PARAM, slug)
  else params.delete(PARAM)
  const query = params.toString()
  return `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`
}

/* Covers keep their own proportions, so the grid is a masonry of columns.
   Projects are dealt across the columns in turn (1 2 / 3 4 …), so the reading
   order stays left-to-right, top-to-bottom. One column on phones. */
const WIDE_QUERY = '(min-width: 768px)'

function subscribeToWidth(onChange: () => void) {
  const query = window.matchMedia(WIDE_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function useColumnCount() {
  return useSyncExternalStore(
    subscribeToWidth,
    () => (window.matchMedia(WIDE_QUERY).matches ? 2 : 1),
    () => 2,
  )
}

export function WorkGrid({ projects }: { projects: Project[] }) {
  const columnCount = useColumnCount()
  const columns = Array.from({ length: columnCount }, (_, column) =>
    projects.map((project, index) => ({ project, index })).filter(({ index }) => index % columnCount === column),
  )

  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  // True when this page pushed the history entry, so Close can simply go back.
  const pushedEntry = useRef(false)

  // The URL is the source of truth (?project=slug): case studies can be shared
  // as links, and the browser Back button closes the modal.
  useEffect(() => {
    const syncFromUrl = () => {
      const slug = readSlugFromUrl()
      const isKnown = projects.some((project) => project.slug === slug)
      if (!isKnown) pushedEntry.current = false
      setActiveSlug(isKnown ? slug : null)
    }
    syncFromUrl()
    window.addEventListener('popstate', syncFromUrl)
    return () => window.removeEventListener('popstate', syncFromUrl)
  }, [projects])

  const openCase = useCallback((slug: string) => {
    window.history.pushState({ caseStudy: slug }, '', urlFor(slug))
    pushedEntry.current = true
    setActiveSlug(slug)
  }, [])

  const showCase = useCallback((slug: string) => {
    window.history.replaceState(window.history.state, '', urlFor(slug))
    setActiveSlug(slug)
  }, [])

  const closeCase = useCallback(() => {
    // Already closed through the Back button: nothing left to undo in history.
    if (!readSlugFromUrl()) {
      setActiveSlug(null)
      return
    }
    if (pushedEntry.current) {
      pushedEntry.current = false
      window.history.back()
      return
    }
    window.history.replaceState(window.history.state, '', urlFor(null))
    setActiveSlug(null)
  }, [])

  return (
    <>
      <div className="flex items-start gap-4 md:gap-6">
        {columns.map((column, columnIndex) => (
          <ul key={columnIndex} className="flex min-w-0 flex-1 flex-col gap-4 md:gap-6">
            {column.map(({ project, index }) => (
              <li key={project.slug} className="flex">
                <ProjectCard project={project} index={index} onOpen={() => openCase(project.slug)} />
              </li>
            ))}
          </ul>
        ))}
      </div>

      <CaseStudyDialog projects={projects} activeSlug={activeSlug} onClose={closeCase} onNavigate={showCase} />
    </>
  )
}
