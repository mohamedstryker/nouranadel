const navLinks = [
  { href: '#setlist', label: 'Setlist' },
  { href: '#menu', label: 'Menu' },
  { href: '#backstage', label: 'Backstage' },
  { href: '#brew', label: 'Brew' },
  { href: '#reviews', label: 'Reviews' },
]

export function IcedNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/95 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-6 md:px-10"
      >
        <a href="#top" className="font-display text-2xl tracking-wide uppercase">
          Nouran Adel
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs tracking-[0.2em] text-muted uppercase transition-colors hover:text-foreground focus-visible:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#encore"
          className="rounded-full bg-accent px-5 py-2 font-display text-lg text-background uppercase transition-opacity hover:opacity-90"
        >
          Book me
        </a>
      </nav>
    </header>
  )
}
