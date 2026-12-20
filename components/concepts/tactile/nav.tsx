const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function TactileNav() {
  return (
    <header className="sticky top-4 z-40 mx-auto flex w-[min(92vw,60rem)] items-center justify-between gap-4 rounded-full bg-background px-5 py-3 shadow-[0_10px_30px_-12px_var(--shadow-dark)] md:px-7">
      <a href="#top" className="font-display text-xl font-medium tracking-tight">
        Nouran Adel
      </a>
      <nav aria-label="Primary">
        <ul className="flex items-center gap-1 text-sm md:gap-2">
          {navItems.map((item) => (
            <li key={item.href} className="hidden md:block">
              <a href={item.href} className="block rounded-full px-4 py-2 text-muted hover:text-foreground">
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="block rounded-full bg-accent px-5 py-2 font-medium text-background">
              Hire me
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
