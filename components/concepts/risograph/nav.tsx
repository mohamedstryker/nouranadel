const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function RisoNav() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b-2 border-line bg-background px-5 py-4 md:px-10">
      <a href="#top" className="font-display text-2xl uppercase">
        Nouran Adel
      </a>
      <nav aria-label="Primary">
        <ul className="flex gap-4 font-body text-xs uppercase tracking-[0.12em] md:gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-accent-2">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
