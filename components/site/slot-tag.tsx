import type { ReactNode } from 'react'

type SlotTagProps = {
  children?: ReactNode
  className?: string
}

/**
 * Small dashed lime tag that marks content which has not been filled in yet.
 * It is rendered only while the matching entry in lib/portfolio-data.ts is
 * still a placeholder, so it disappears by itself once real content is added.
 */
export function SlotTag({ children = 'Slot', className = '' }: SlotTagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-lime bg-background/90 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-lime ${className}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
      {children}
    </span>
  )
}
