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

      {/* Drifting color blobs staggered down the page */}
      <div className="absolute top-[12%] -left-32 h-[32rem] w-[32rem] rounded-full bg-primary/10 blur-3xl animate-blob" />
      <div
        className="absolute top-[38%] -right-40 h-[34rem] w-[34rem] rounded-full bg-blue-500/10 blur-3xl animate-blob"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="absolute top-[62%] -left-24 h-[30rem] w-[30rem] rounded-full bg-violet-500/10 blur-3xl animate-blob"
        style={{ animationDelay: "-4s" }}
      />
      <div
        className="absolute top-[85%] -right-16 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-3xl animate-blob"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  )
}
