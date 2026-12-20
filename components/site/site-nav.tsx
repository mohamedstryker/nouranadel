'use client'

import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '@/lib/hooks'
import { useContent } from './content-provider'

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export function SiteNav() {
  const { site } = useContent()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  // The mobile menu is a simple disclosure: Escape closes it and hands focus
  // back to the Menu button; it also closes if the window grows to desktop.
  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (isDesktop) setMenuOpen(false)
  }, [isDesktop])

  return (
    // Same left/right margin as the page content, so the bar lines up with everything below it.
    <header className="fixed inset-x-0 top-0 z-50 px-5 pt-3 md:px-10 md:pt-4">
      {/* Dims the page behind the open phone menu; tapping it closes the menu. */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 -z-10 bg-background/80 backdrop-blur-sm md:hidden"
        />
      )}
      <nav aria-label="Primary">
        {/* The dark glass bar keeps the links readable over the hero art and every section below. */}
        <div className="flex items-center justify-between gap-3 rounded-full border border-foreground/15 bg-background/80 py-1.5 pl-5 pr-1.5 backdrop-blur-xl">
          <a
            href="#top"
            data-cursor="hover"
            translate="no"
            className="inline-flex min-h-11 items-center font-display text-sm uppercase tracking-tight"
          >
            {site.name}
          </a>

          <ul className="hidden items-center font-mono text-xs uppercase tracking-[0.2em] md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-cursor="hover"
                  className="inline-flex min-h-11 items-center px-3 transition-colors hover:text-pink lg:px-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              data-cursor="hover"
              className="gradient-fill hidden min-h-11 items-center rounded-full px-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-background transition-transform hover:scale-105 min-[420px]:inline-flex"
            >
              Hire Me
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground px-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:bg-foreground hover:text-background md:hidden"
            >
              <span aria-hidden="true" className="relative block h-2.5 w-4">
                <span className={`absolute inset-x-0 top-0 h-0.5 bg-current transition-transform duration-300 ${menuOpen ? 'translate-y-1 rotate-45' : ''}`} />
                <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-current transition-transform duration-300 ${menuOpen ? '-translate-y-1 -rotate-45' : ''}`} />
              </span>
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!menuOpen}
          className="mt-2 rounded-3xl border border-foreground/15 bg-background/95 p-3 backdrop-blur-xl md:hidden"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-foreground/10 last:border-b-0">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-14 items-center justify-between px-3 font-display text-2xl uppercase tracking-[-0.02em] transition-colors hover:text-pink"
                >
                  {link.label}
                  <span aria-hidden="true" className="font-mono text-base text-lime">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="gradient-fill mt-3 flex min-h-12 items-center justify-center rounded-full font-mono text-sm font-semibold uppercase tracking-[0.18em] text-background min-[420px]:hidden"
          >
            Hire Me
          </a>
        </div>
      </nav>
    </header>
  )
}
