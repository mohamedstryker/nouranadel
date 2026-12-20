const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
]

export function KineticNav() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-4 bg-background/90 px-5 py-4 backdrop-blur md:px-10">
      <a href="#top" className="font-display text-xl font-semibold tracking-tight">
        Nouran Adel
      </a>
      <nav aria-label="Primary">
        <ul className="flex items-center gap-5 text-sm md:gap-8">
          {navItems.map((item) => (
            <li key={item.href} className="hidden sm:block">
              <a href={item.href} className="text-muted hover:text-foreground">
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="block rounded-full bg-accent px-4 py-2 font-medium text-background">
              Hire me
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
