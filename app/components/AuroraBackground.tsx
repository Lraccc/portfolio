type AuroraBackgroundProps = {
  className?: string
  /** Show the subtle grid overlay with a radial fade */
  grid?: boolean
}

/**
 * Decorative, non-interactive background layer: a few large blurred gradient
 * "blobs" that drift slowly, optionally over a faded grid. Purely presentational
 * and hidden from assistive tech. Static positions => no hydration mismatch.
 */
export default function AuroraBackground({ className = "", grid = false }: AuroraBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {grid && (
        <div
          className="absolute inset-0 bg-grid opacity-[0.35]"
          style={{
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, #000 40%, transparent 100%)",
          }}
        />
      )}

      <div className="absolute -top-24 -left-24 h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-3xl animate-blob" />
      <div
        className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-blue-500/20 blur-3xl animate-blob"
        style={{ animationDelay: "-7s" }}
      />
      <div
        className="absolute -bottom-28 left-1/3 h-[26rem] w-[26rem] rounded-full bg-violet-500/15 blur-3xl animate-blob"
        style={{ animationDelay: "-14s" }}
      />
    </div>
  )
}
