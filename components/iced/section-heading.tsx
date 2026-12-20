import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <header className="flex flex-col gap-5">
      <p className="flex items-center gap-3 text-xs tracking-[0.25em] text-accent uppercase">
        <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.88] uppercase">{title}</h2>
    </header>
  )
}
