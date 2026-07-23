"use client"

import { AnimatePresence, motion } from "framer-motion"
import dynamic from "next/dynamic"
import CursorTrail from "./CursorTrail"
import AuroraBackground from "./AuroraBackground"
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion"

// Client-side only component to prevent hydration mismatch
import { useEffect, useState, type CSSProperties } from 'react'

// Defer the heavy Three.js laptop into its own client-only chunk so it doesn't
// block or inflate the initial page load. A placeholder holds the layout space.
const Laptop3D = dynamic(() => import("@/app/components/Laptop3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[700px] w-full items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
    </div>
  ),
})

// Cycles through roles beneath the name for a bit of motion/personality
const ROLES = ["Frontend Developer", "Backend Developer", "Problem Solver", "IT Graduate"]

const RotatingRole = () => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2200)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          className="text-gradient-animated font-bold"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const FloatingObjects = () => {
  // Use useState to ensure client-side rendering only
  const [isClient, setIsClient] = useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Only render the content on the client side
  if (!isClient) return <div className="absolute inset-0"></div>;

  // Reduced motion: skip the decorative shapes entirely rather than animate them.
  if (prefersReducedMotion) return <div className="absolute inset-0"></div>;

  // Generate objects with random properties. These animate via a pure-CSS
  // keyframe (see .animate-float-drift in globals.css) instead of Framer
  // Motion, so the browser compositor drives them instead of per-frame JS —
  // the count no longer meaningfully affects main-thread cost.
  const objects = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    driftX: Math.random() * 80 + 40,
    driftY: Math.random() * 80 + 40,
  }))

  // Generate triangles with random properties
  const triangles = Array.from({ length: 2 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 25 + 15,
    delay: Math.random() * 3,
    driftX: Math.random() * 100 + 60,
    driftY: Math.random() * 80 + 40,
  }))

  // Generate squares with random properties
  const squares = Array.from({ length: 2 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 30 + 20,
    delay: Math.random() * 4,
    driftX: Math.random() * 120 + 60,
    driftY: Math.random() * 100 + 50,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {objects.map((obj) => (
        <div
          key={obj.id}
          className="absolute rounded-full bg-gradient-to-br from-primary/10 to-blue-500/10 animate-float-drift"
          style={{
            width: obj.size,
            height: obj.size,
            left: `${obj.x}%`,
            top: `${obj.y}%`,
            "--drift-duration": `${obj.duration}s`,
            "--drift-delay": `${-obj.delay}s`,
            "--drift-x": `${obj.driftX}px`,
            "--drift-y": `${obj.driftY}px`,
          } as CSSProperties}
        />
      ))}

      {/* Additional geometric shapes */}
      {triangles.map((triangle) => (
        <div
          key={`triangle-${triangle.id}`}
          className="absolute w-0 h-0 border-l-[15px] border-r-[15px] border-b-[25px] border-l-transparent border-r-transparent border-b-primary/20 animate-float-drift"
          style={{
            left: `${triangle.left}%`,
            top: `${triangle.top}%`,
            "--drift-duration": `${triangle.duration}s`,
            "--drift-delay": `${-triangle.delay}s`,
            "--drift-x": `${triangle.driftX}px`,
            "--drift-y": `${triangle.driftY}px`,
          } as CSSProperties}
        />
      ))}

      {/* Floating squares */}
      {squares.map((square) => (
        <div
          key={`square-${square.id}`}
          className="absolute w-8 h-8 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-lg animate-float-drift"
          style={{
            left: `${square.left}%`,
            top: `${square.top}%`,
            "--drift-duration": `${square.duration}s`,
            "--drift-delay": `${-square.delay}s`,
            "--drift-x": `${square.driftX}px`,
            "--drift-y": `${square.driftY}px`,
          } as CSSProperties}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <div className="relative isolate flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <CursorTrail />
      <AuroraBackground grid />
      <FloatingObjects />
      <div className="mx-auto w-full max-w-[95vw] px-6 pt-28 pb-16 lg:flex lg:items-center lg:justify-between lg:gap-x-10 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-lg lg:flex-shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for opportunities
            </span>
          </motion.div>
          <motion.h1
            className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="text-gradient">Carl Janssen Tampus</span>
          </motion.h1>
          <motion.p
            className="mt-4 text-2xl sm:text-3xl font-semibold text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <RotatingRole />
          </motion.p>
          <motion.p
            className="mt-6 text-lg leading-8 text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Hi! I’m Carl Janssen Tampus, a recent IT graduate from Cebu Institute of Technology – University who builds things using frontend and backend technologies. When I’m not coding, I’m usually gaming, cycling, or fixing whatever decided to stop working—from PCs and Android phones to washing machines, bicycles, motorcycles, and even air-cons. Basically, I’m that person who can’t walk past a broken thing without whispering “I can fix that”—whether it’s buggy code, a dying gadget, or life’s occasional plot twist 😄
          </motion.p>
          <motion.div
            className="mt-10 flex items-center gap-x-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a
              href="#work"
              className="apple-button group"
            >
              View My Work
              <span aria-hidden="true" className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="group text-sm font-semibold leading-6 text-foreground transition-colors hover:text-primary"
            >
              Get in touch{" "}
              <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>
        </div>
        <motion.div
            className="mt-16 lg:mt-0 lg:flex-1 flex justify-end"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="lg:mr-0 w-full overflow-visible">
            <Laptop3D />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
