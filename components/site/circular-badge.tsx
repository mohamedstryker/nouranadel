type CircularBadgeProps = {
  className?: string
}

export function CircularBadge({ className }: CircularBadgeProps) {
  return (
    <div className={`grid size-24 place-items-center rounded-full bg-background/60 backdrop-blur-sm md:size-32 ${className ?? ''}`}>
      <svg viewBox="0 0 120 120" aria-hidden="true" className="animate-spin-slow absolute inset-0 size-full">
        <defs>
          <path id="badge-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text className="fill-foreground font-mono text-[9px] uppercase">
          <textPath href="#badge-ring" textLength="272" lengthAdjust="spacing">
            Available for projects ✦ Available for projects ✦
          </textPath>
        </text>
      </svg>
      <span aria-hidden="true" className="size-3 rounded-full bg-lime" />
      <span className="sr-only">Available for projects</span>
    </div>
  )
}
