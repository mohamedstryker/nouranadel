'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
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

export function WorkGrid({ projects }: { projects: Project[] }) {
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
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:auto-rows-[minmax(16rem,auto)] lg:grid-cols-6">
        {projects.map((project, index) => (
          <li key={project.slug} className={`flex ${project.layout}`}>
            <ProjectCard project={project} index={index} onOpen={() => openCase(project.slug)} />
          </li>
        ))}
      </ul>

      <CaseStudyDialog projects={projects} activeSlug={activeSlug} onClose={closeCase} onNavigate={showCase} />
    </>
  )
}
