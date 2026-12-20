const ARM_COUNT = 6

const FLOATING_SPHERES = [
  { top: '16%', left: '58%', size: 30, delay: '0s', gradient: 'radial-gradient(circle at 30% 30%, #ffffff, #FF3DA5 45%, #7B2FF7)' },
  { top: '62%', left: '88%', size: 44, delay: '1.2s', gradient: 'radial-gradient(circle at 30% 30%, #ffffff, #D62AD0 45%, #7B2FF7)' },
]

type RibbonFallbackProps = {
  /** True while the real 3D scene is about to replace this, so nothing flashes in first. */
  hidden?: boolean
}

/**
 * Lightweight CSS stand-in for the 3D spiral. This is what phones, tablets,
 * low-power devices and people who prefer reduced motion get: no WebGL, no
 * JavaScript animation, one slow compositor-only rotation (none at all with
 * reduced motion, and paused whenever the hero is scrolled out of view).
 */
export function RibbonFallback({ hidden = false }: RibbonFallbackProps) {
  if (hidden) return null

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Phones and tablets: fills the hero's art zone, right edge on the page margin.
          Desktop without 3D: centred in the right side of the hero. */}
      <div className="absolute right-0 top-1/2 aspect-square h-full max-h-64 -translate-y-1/2 opacity-90 md:max-h-80 lg:right-48 lg:size-[min(26vw,420px)] lg:max-h-none">
        <div className="animate-spin-slow relative size-full">
          {Array.from({ length: ARM_COUNT }, (_, arm) => (
            <span key={arm} className="absolute inset-0" style={{ transform: `rotate(${arm * (360 / ARM_COUNT)}deg)` }}>
              <span
                className="absolute left-1/2 top-0 h-[46%] w-[26%] -translate-x-1/2 rounded-full"
                style={{
                  background: 'linear-gradient(180deg, #FF3DA5 0%, #D62AD0 50%, #7B2FF7 100%)',
                  boxShadow: 'inset -8px -10px 16px rgb(0 0 0 / 0.35), inset 6px 6px 12px rgb(255 255 255 / 0.25)',
                }}
              />
            </span>
          ))}
        </div>
      </div>

      {FLOATING_SPHERES.map((sphere) => (
        <span
          key={sphere.top}
          className="animate-soft-float absolute hidden rounded-full lg:block"
          style={{
            top: sphere.top,
            left: sphere.left,
            width: sphere.size,
            height: sphere.size,
            background: sphere.gradient,
            animationDelay: sphere.delay,
          }}
        />
      ))}
    </div>
  )
}
