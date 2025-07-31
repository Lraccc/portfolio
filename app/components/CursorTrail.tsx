"use client"

import useCanvasCursor from '../../hooks/useCanvasCursor'

const CursorTrail = () => {
  useCanvasCursor()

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