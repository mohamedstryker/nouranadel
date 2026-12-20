import Link from 'next/link'
import { concepts, type ConceptSlug } from '@/lib/concepts'

type ConceptSwitcherProps = {
  current: ConceptSlug
}

export function ConceptSwitcher({ current }: ConceptSwitcherProps) {
  return (
    <nav
      aria-label="Design concepts"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 border-2 border-line bg-background p-1 shadow-lg"
    >
      <ul className="flex flex-wrap items-center justify-center gap-1 font-body text-xs uppercase tracking-[0.12em]">
        <li>
          <Link href="/" className="block px-3 py-2 text-muted hover:text-foreground">
            All
          </Link>
        </li>
        {concepts.map((concept) => (
          <li key={concept.slug}>
            <Link
              href={`/${concept.slug}`}
              aria-current={concept.slug === current ? 'page' : undefined}
              className="block px-3 py-2 hover:text-accent aria-[current=page]:bg-foreground aria-[current=page]:text-background"
            >
              {concept.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
