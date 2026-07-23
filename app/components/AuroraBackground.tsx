type AuroraBackgroundProps = {
  className?: string
  /** Show the subtle grid overlay with a radial fade */
  grid?: boolean
}

/**
 * Decorative, non-interactive grid overlay with a radial fade. Purely
 * presentational and hidden from assistive tech. Static positions => no
 * hydration mismatch.
 *
 * Used to render its own drifting blur-3xl "blob" divs too, but those sat in
 * the same viewport as SiteBackground's blobs (Hero, Contact), doubling the
 * blur-compositing cost right where users spend the most time. SiteBackground
 * already provides the ambient color there, so this component now only
 * draws the grid.
 */
export default function AuroraBackground({ className = "", grid = false }: AuroraBackgroundProps) {
  if (!grid) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0 bg-grid opacity-[0.35]"
        style={{
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 40%, transparent 100%)",
        }}
      />
    </div>
  )
}
