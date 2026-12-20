import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react'

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mediaQueryList = window.matchMedia(query)
      mediaQueryList.addEventListener('change', onChange)
      return () => mediaQueryList.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Large screen with a mouse or trackpad: the only place the heavy effects run. */
export const DESKTOP_POINTER_QUERY = '(min-width: 1024px) and (pointer: fine)'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function isLowPowerDevice() {
  const { hardwareConcurrency, deviceMemory } = navigator as Navigator & { deviceMemory?: number }
  const prefersLessData = window.matchMedia('(prefers-reduced-data: reduce)').matches
  return prefersLessData || (hardwareConcurrency ?? 8) <= 2 || (deviceMemory ?? 8) < 4
}

/**
 * Decides, after the page has mounted, whether this device should get the
 * real-time 3D scene. Starts as `false` so phones, tablets and low-power
 * laptops never download the three.js bundle at all.
 */
export function useCanRender3D(enabled: boolean) {
  const isDesktopPointer = useMediaQuery(DESKTOP_POINTER_QUERY)
  const [capable, setCapable] = useState(false)

  useEffect(() => {
    setCapable(hasWebGL() && !isLowPowerDevice())
  }, [])

  return enabled && isDesktopPointer && capable
}

/** True while the element is on screen. Used to pause off-screen animation. */
export function useOnScreen(ref: RefObject<Element | null>, rootMargin = '0px') {
  const [onScreen, setOnScreen] = useState(true)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, rootMargin])

  return onScreen
}
