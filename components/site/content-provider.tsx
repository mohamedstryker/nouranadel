'use client'

import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { defaultContent, resolveContent, type ResolvedContent, type SiteContent } from '@/lib/content'

/**
 * Hands the saved content (from the dashboard) to every section of the site.
 *
 * The home page reads the content once on the server and wraps the page in
 * <ContentProvider>. Sections call `useContent()` instead of importing fixed
 * values, so an edit in the dashboard shows up everywhere at once.
 */
const ContentContext = createContext<ResolvedContent>(resolveContent(defaultContent))

export function ContentProvider({ content, children }: { content: SiteContent; children: ReactNode }) {
  const resolved = useMemo(() => resolveContent(content), [content])
  return <ContentContext.Provider value={resolved}>{children}</ContentContext.Provider>
}

export function useContent() {
  return useContext(ContentContext)
}
