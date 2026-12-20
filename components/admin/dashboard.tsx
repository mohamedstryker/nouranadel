'use client'

import { useEffect, useMemo, useState } from 'react'
import type { SiteContent } from '@/lib/content'
import {
  AboutSection,
  ContactSection,
  ProcessSection,
  ProfileSection,
  ProjectsSection,
  SeoSection,
  ServicesSection,
  TestimonialsSection,
  type SectionProps,
} from './sections'

const TABS: { id: string; label: string; Section: (props: SectionProps) => React.ReactNode }[] = [
  { id: 'profile', label: 'Profile', Section: ProfileSection },
  { id: 'about', label: 'About', Section: AboutSection },
  { id: 'projects', label: 'Projects', Section: ProjectsSection },
  { id: 'services', label: 'Services', Section: ServicesSection },
  { id: 'process', label: 'Process', Section: ProcessSection },
  { id: 'testimonials', label: 'Testimonials', Section: TestimonialsSection },
  { id: 'contact', label: 'Contact', Section: ContactSection },
  { id: 'seo', label: 'Google', Section: SeoSection },
]

type SaveState =
  | { kind: 'idle' }
  | { kind: 'saving' }
  | { kind: 'saved' }
  | { kind: 'error'; message: string }

type DashboardProps = {
  initialContent: SiteContent
  /** Set when saving cannot work yet (storage not connected). */
  storageProblem: string | null
}

/**
 * The editing screen. Holds one working copy of the content; nothing reaches
 * the live site until "Save changes" is pressed.
 */
export function Dashboard({ initialContent, storageProblem }: DashboardProps) {
  const [content, setContent] = useState(initialContent)
  const [saved, setSaved] = useState(initialContent)
  const [activeTab, setActiveTab] = useState(TABS[0].id)
  const [saveState, setSaveState] = useState<SaveState>({ kind: 'idle' })

  const isDirty = useMemo(() => JSON.stringify(content) !== JSON.stringify(saved), [content, saved])
  const isSaving = saveState.kind === 'saving'

  // Warn before closing the tab with unsaved changes.
  useEffect(() => {
    if (!isDirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [isDirty])

  async function save() {
    setSaveState({ kind: 'saving' })
    try {
      const response = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      })
      const result = (await response.json().catch(() => null)) as { content?: SiteContent; error?: string } | null

      if (!response.ok || !result?.content) {
        setSaveState({ kind: 'error', message: result?.error ?? 'Saving failed. Nothing was changed. Try again.' })
        return
      }

      // The server tidies the content (trims text, completes links); show that version.
      setContent(result.content)
      setSaved(result.content)
      setSaveState({ kind: 'saved' })
    } catch {
      setSaveState({ kind: 'error', message: 'Could not reach the site. Check your internet and try again.' })
    }
  }

  async function signOut() {
    if (isDirty && !window.confirm('You have changes that are not saved. Sign out anyway?')) return
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => null)
    window.location.reload()
  }

  function change(next: SiteContent) {
    setContent(next)
    if (saveState.kind !== 'idle') setSaveState({ kind: 'idle' })
  }

  const ActiveSection = (TABS.find((tab) => tab.id === activeTab) ?? TABS[0]).Section

  let status = 'Everything is saved'
  if (isSaving) status = 'Saving…'
  else if (isDirty) status = 'You have unsaved changes'
  else if (saveState.kind === 'saved') status = 'Saved. The site is updated.'

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-foreground/15 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-3 md:px-8">
          <div className="min-w-0">
            <p className="font-display text-lg uppercase leading-none tracking-[-0.01em]">Dashboard</p>
            <p aria-live="polite" className={`mt-1 text-xs uppercase tracking-[0.12em] ${isDirty ? 'text-lime' : 'text-muted-foreground'}`}>
              {status}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-foreground/25 px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:border-lime hover:text-lime"
            >
              View site ↗
            </a>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex min-h-11 items-center rounded-full border border-foreground/25 px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:border-lime hover:text-lime"
            >
              Sign out
            </button>
            <button
              type="button"
              onClick={save}
              disabled={!isDirty || isSaving || Boolean(storageProblem)}
              className="gradient-fill inline-flex min-h-11 items-center rounded-full px-6 text-xs font-bold uppercase tracking-[0.14em] text-background transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
            >
              {isSaving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>

        {/* Phones: one row you swipe sideways (scrollbar hidden). Wider screens: the tabs wrap. */}
        <nav aria-label="Sections" className="mx-auto max-w-4xl overflow-x-auto px-5 pb-3 [scrollbar-width:none] md:px-8 [&::-webkit-scrollbar]:hidden">
          <ul className="flex w-max gap-2 md:w-auto md:flex-wrap">
            {TABS.map((tab) => (
              <li key={tab.id}>
                <button
                  type="button"
                  aria-current={tab.id === activeTab ? 'page' : undefined}
                  onClick={() => {
                    setActiveTab(tab.id)
                    window.scrollTo({ top: 0 })
                  }}
                  className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    tab.id === activeTab ? 'bg-foreground text-background' : 'border border-foreground/20 text-muted-foreground hover:border-foreground/50 hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-8 md:px-8 md:py-12">
        {storageProblem && (
          <p role="alert" className="mb-8 rounded-2xl border border-pink/60 bg-pink/10 p-5 text-sm leading-relaxed">
            <strong className="font-semibold">Saving is switched off.</strong> {storageProblem}
          </p>
        )}
        {saveState.kind === 'error' && (
          <p role="alert" className="mb-8 rounded-2xl border border-pink/60 bg-pink/10 p-5 text-sm leading-relaxed">
            {saveState.message}
          </p>
        )}

        <ActiveSection content={content} onChange={change} />

        <p className="mt-12 border-t border-foreground/10 pt-6 text-sm leading-relaxed text-muted-foreground">
          Changes appear on the live site a few seconds after you press “Save changes”. Images are made smaller
          automatically when you upload them.
        </p>
      </main>
    </div>
  )
}
