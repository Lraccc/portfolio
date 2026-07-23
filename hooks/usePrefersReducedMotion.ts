import { useEffect, useState } from "react"

/**
 * Tracks the `prefers-reduced-motion` media query so heavy/continuous
 * animations (canvas cursor trail, floating shapes, 3D auto-rotate) can be
 * skipped for users who've asked the OS to reduce motion — which also
 * doubles as a solid proxy for "please don't burn my CPU/GPU".
 */
export default function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  return prefersReducedMotion
}
