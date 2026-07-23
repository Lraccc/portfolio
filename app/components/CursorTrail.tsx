"use client"

import { useEffect, useState } from 'react'
import useCanvasCursor from '../../hooks/useCanvasCursor'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'

const CursorTrail = () => {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [hasFinePointer, setHasFinePointer] = useState(false)

  useEffect(() => {
    setHasFinePointer(window.matchMedia('(pointer: fine)').matches)
  }, [])

  const enabled = hasFinePointer && !prefersReducedMotion

  // Skip the canvas + rAF loop entirely on touch devices (no mouse to trail)
  // and when the user asked for reduced motion — cheapest possible fix.
  useCanvasCursor(enabled)

  if (!enabled) return null

  return (
    <canvas
      id="canvas"
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    />
  )
}

export default CursorTrail 