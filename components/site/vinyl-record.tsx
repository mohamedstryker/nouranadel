'use client'

import { useContent } from './content-provider'

type VinylRecordProps = {
  /** Unique per record on the page; used for the SVG gradient and text path. */
  id: string
  /** Position and size, e.g. "absolute -left-24 -bottom-24 size-[460px]". */
  className?: string
}

// Everything below is drawn on a 400 x 400 canvas with the centre at 200,200.
const CENTER = 200
const DISC_RADIUS = 198
const LABEL_RADIUS = 62
const LABEL_TEXT_RADIUS = 46
const FIRST_GROOVE = 74
const LAST_GROOVE = 192
const GROOVE_STEP = 3.5

// One thin ring per groove. Every eighth one is left out, which leaves the
// darker bands a real record has between its tracks.
const GROOVES = Array.from(
  { length: Math.floor((LAST_GROOVE - FIRST_GROOVE) / GROOVE_STEP) + 1 },
  (_, index) => ({
    radius: FIRST_GROOVE + index * GROOVE_STEP,
    opacity: index % 2 === 0 ? 0.1 : 0.05,
    isGap: index % 8 === 7,
  }),
).filter((groove) => !groove.isGap)

/**
 * A spinning vinyl record, used as a background decoration.
 *
 * The disc, its grooves and the label turn together. The white light
 * reflection on top stays still, the way it does on a real turntable, and
 * that is what makes the turning readable. Spin speed and the
 * reduced-motion behaviour live in globals.css (.vinyl-spin).
 */
export function VinylRecord({ id, className = '' }: VinylRecordProps) {
  const { site } = useContent()
  const gradientId = `${id}-label`
  const textPathId = `${id}-text`
  const labelText = `${site.name} ✦ ${site.jobTitle} ✦ `
  const textCircumference = 2 * Math.PI * LABEL_TEXT_RADIUS

  return (
    <div aria-hidden="true" className={`vinyl ${className}`}>
      <div className="vinyl-spin absolute inset-0">
        <svg viewBox="0 0 400 400" className="size-full">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF3DA5" />
              <stop offset="55%" stopColor="#D62AD0" />
              <stop offset="100%" stopColor="#7B2FF7" />
            </linearGradient>
            {/* A circle written as a path, so the label text can run around it. */}
            <path
              id={textPathId}
              d={`M ${CENTER} ${CENTER - LABEL_TEXT_RADIUS} a ${LABEL_TEXT_RADIUS} ${LABEL_TEXT_RADIUS} 0 1 1 0 ${LABEL_TEXT_RADIUS * 2} a ${LABEL_TEXT_RADIUS} ${LABEL_TEXT_RADIUS} 0 1 1 0 ${-LABEL_TEXT_RADIUS * 2}`}
            />
          </defs>

          {/* The record itself */}
          <circle cx={CENTER} cy={CENTER} r={DISC_RADIUS} fill="#0b0b0f" stroke="white" strokeOpacity="0.16" strokeWidth="1" />

          {/* Grooves */}
          <g fill="none" stroke="white" strokeWidth="0.9">
            {GROOVES.map((groove) => (
              <circle key={groove.radius} cx={CENTER} cy={CENTER} r={groove.radius} strokeOpacity={groove.opacity} />
            ))}
          </g>

          {/* Paper label in the brand gradient */}
          <circle cx={CENTER} cy={CENTER} r={LABEL_RADIUS} fill={`url(#${gradientId})`} />
          <circle cx={CENTER} cy={CENTER} r={LABEL_RADIUS - 5} fill="none" stroke="#0a0a0a" strokeOpacity="0.35" strokeWidth="0.8" />
          <text
            fill="#0a0a0a"
            fontSize="9"
            fontWeight="600"
            letterSpacing="1.5"
            textLength={textCircumference}
            lengthAdjust="spacing"
            className="font-mono uppercase"
          >
            <textPath href={`#${textPathId}`}>{labelText}</textPath>
          </text>
          <circle cx={CENTER} cy={CENTER} r="30" fill="none" stroke="#0a0a0a" strokeOpacity="0.35" strokeWidth="0.8" />
          <circle cx={CENTER} cy={CENTER - 18} r="3" fill="#C6FF00" />

          {/* Spindle hole */}
          <circle cx={CENTER} cy={CENTER} r="7" fill="#050505" />
        </svg>

        {/* A faint pink and violet tint that turns with the record. */}
        <span className="vinyl-tint" />
      </div>

      {/* Light reflection: does not turn. */}
      <span className="vinyl-sheen" />
    </div>
  )
}
