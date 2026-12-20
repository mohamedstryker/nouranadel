const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function EditorialNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background">
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-10">
        <a href="#top" className="font-display text-2xl">
          Nouran Adel
        </a>
        <nav aria-label="Primary">
          <ul className="flex gap-5 font-body text-sm md:gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="underline-offset-4 hover:text-accent hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
