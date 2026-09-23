"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion"

// ScrollTrigger touches `window`/`document`, so only register it in the
// browser — this file still gets evaluated during SSR because it's a
// client component (those render on the server for the initial HTML too).
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
  // Mobile browser chrome (the URL bar collapsing as you scroll) fires
  // `resize` events mid-scroll; without this, ScrollTrigger's default
  // auto-refresh-on-resize re-measures the pin using a momentarily
  // different viewport height and can make it stutter or jump.
  ScrollTrigger.config({ ignoreMobileResize: true })
}

interface ScrollVideoHeroProps {
  videoSrc: string
  /** How much scroll distance (in viewport heights) the scrub plays over. */
  scrollHeightVh?: number
  children?: ReactNode
}

/**
 * Full-screen background video whose playback position is driven by scroll
 * instead of time. The section pins in place while the user scrolls through
 * `scrollHeightVh` worth of page, scrubbing the video from frame 0 to its
 * last frame; once the scrub finishes the section unpins and the page
 * continues into whatever comes next.
 */
export default function ScrollVideoHero({
  videoSrc,
  scrollHeightVh = 300,
  children,
}: ScrollVideoHeroProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Belt-and-suspenders: nothing here ever calls play(), but make sure a
    // browser that decides to start decoding on `preload="auto"` doesn't
    // also start playing.
    video.pause()

    // iOS Safari renders a solid black rect for a freshly loaded <video>
    // until it has been seeked at least once. Nudging currentTime forward a
    // hair (no play() involved) forces it to decode and paint frame 0 so the
    // poster isn't just a black box before the user starts scrolling.
    const primeFirstFrame = () => {
      if (video.currentTime === 0) video.currentTime = 0.01
    }
    if (video.readyState >= 1) primeFirstFrame()
    else video.addEventListener("loadedmetadata", primeFirstFrame, { once: true })

    // Reduced-motion users get a static first frame and normal document
    // flow — no pinning, no scroll-jacking.
    if (prefersReducedMotion) {
      return () => video.removeEventListener("loadedmetadata", primeFirstFrame)
    }

    const wrapper = wrapperRef.current
    const pin = pinRef.current
    if (!wrapper || !pin) return

    let tween: gsap.core.Tween | undefined

    // Scroll-to-video-time mapping:
    // `wrapper` is `scrollHeightVh` tall and acts purely as a scroll-distance
    // ruler; `pin` (one viewport tall) is what actually gets pinned to the
    // screen for that whole distance. ScrollTrigger turns "how far the user
    // has scrolled through wrapper" into a 0→1 progress value and — because
    // this tween's target is `currentTime` — feeds that progress straight
    // into `video.currentTime` between 0 and the clip's real duration.
    // `scrub: 0.8` is what makes this smooth: instead of snapping the video
    // straight to the scroll position on every scroll/wheel/touch event,
    // GSAP's own ticker (which runs on requestAnimationFrame) eases
    // currentTime toward the target over ~0.8s, so fast flicks and choppy
    // trackpad/touch scroll events don't translate into visibly stepping
    // frames — we never attach our own scroll listener or rAF loop at all.
    const setupScrub = () => {
      const duration = video.duration
      // A non-"faststart" mp4 can report `duration === Infinity` in Chrome
      // until it's been seeked near the end at least once — Infinity is
      // truthy and not NaN, so it'd otherwise slip past this guard and feed
      // Infinity/NaN currentTime values into the tween below.
      if (!duration || !Number.isFinite(duration)) return

      tween = gsap.fromTo(
        video,
        { currentTime: 0 },
        {
          currentTime: duration,
          ease: "none",
          // fromTo() defaults to immediateRender: true, which would snap
          // currentTime back to the `from` value (0) the instant this tween
          // is created — undoing the iOS priming nudge above, and flashing
          // back to frame 0 on any remount that happens mid-scroll. Let
          // ScrollTrigger's own progress-based render own currentTime instead.
          immediateRender: false,
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            pin,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        }
      )
    }

    if (video.readyState >= 1) setupScrub()
    else video.addEventListener("loadedmetadata", setupScrub, { once: true })

    return () => {
      video.removeEventListener("loadedmetadata", primeFirstFrame)
      video.removeEventListener("loadedmetadata", setupScrub)
      tween?.scrollTrigger?.kill()
      tween?.kill()
    }
  }, [prefersReducedMotion, scrollHeightVh, videoSrc])

  return (
    <div
      ref={wrapperRef}
      className="relative isolate"
      style={{ height: prefersReducedMotion ? "100vh" : `${scrollHeightVh}vh` }}
    >
      <div ref={pinRef} className="relative h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src={videoSrc}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          // Vendor-prefixed attribute Safari still checks on some iOS
          // versions in addition to the standard `playsinline`/`playsInline`.
          {...({ "webkit-playsinline": "true" } as Record<string, string>)}
        />

        {/* Contrast scrim for the text overlay. Stays solidly dark at the
            bottom (not the theme's --background token) so overlay text and
            the plain-text CTA keep WCAG-reasonable contrast even in the
            light theme, where --background is opaque white. */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/85" />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[95vw] items-center px-6 lg:px-8">
          {children}
        </div>
      </div>
    </div>
  )
}
