/**
 * Page-wide ambient background. Sits behind all content (-z-10) and spans the
 * full document height, so different color "blobs" come into view as you scroll.
 * Purely decorative and hidden from assistive tech. Static positions => no
 * hydration mismatch. Animations are disabled under prefers-reduced-motion.
 */
export default function SiteBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      {/* Base vertical tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent" />

      {/* Faint grid, faded top and bottom */}
      <div
        className="absolute inset-0 bg-grid opacity-[0.12]"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)",
        }}
      />

      {/* Drifting color blobs staggered down the page. Gradients instead of a blur filter, which is re-applied every frame and lags scrolling. */}
      <div className="absolute top-[12%] -left-32 h-[32rem] w-[32rem] bg-[radial-gradient(closest-side,var(--tw-gradient-stops))] from-primary/10 from-50% animate-blob" />
      <div
        className="absolute top-[38%] -right-40 h-[34rem] w-[34rem] bg-[radial-gradient(closest-side,var(--tw-gradient-stops))] from-blue-500/10 from-50% animate-blob"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="absolute top-[62%] -left-24 h-[30rem] w-[30rem] bg-[radial-gradient(closest-side,var(--tw-gradient-stops))] from-violet-500/10 from-50% animate-blob"
        style={{ animationDelay: "-4s" }}
      />
      <div
        className="absolute top-[85%] -right-16 h-[28rem] w-[28rem] bg-[radial-gradient(closest-side,var(--tw-gradient-stops))] from-cyan-500/10 from-50% animate-blob"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  )
}
