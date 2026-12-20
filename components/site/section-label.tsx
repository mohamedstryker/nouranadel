import type { ReactNode } from 'react'

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
      <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
      {children}
    </p>
  )
}
