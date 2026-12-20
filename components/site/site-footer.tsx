'use client'

import { useContent } from './content-provider'
import { SECTION_GUTTER } from './section-heading'

export function SiteFooter() {
  const { site, emailHref } = useContent()
  return (
    <footer className={`border-t border-foreground/15 ${SECTION_GUTTER} py-4 md:py-6`}>
      {/* One row on every screen: copyright on the left margin, links on the right margin. */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {site.name}
          <span className="hidden sm:inline">. All rights reserved.</span>
        </p>
        <ul className="flex flex-wrap items-center gap-x-6">
          {emailHref && (
            <li>
              <a href={emailHref} data-cursor="hover" className="inline-flex min-h-11 items-center normal-case tracking-normal transition-colors hover:text-pink">
                {site.email}
              </a>
            </li>
          )}
          <li>
            <a href="#top" data-cursor="hover" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-pink">
              Back to top
              <span aria-hidden="true">↑</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
