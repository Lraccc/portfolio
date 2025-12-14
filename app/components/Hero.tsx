"use client"

import { motion } from "framer-motion"
import CursorTrail from "./CursorTrail"
import Laptop3D from "@/app/components/Laptop3D";

// Client-side only component to prevent hydration mismatch
import { useEffect, useState } from 'react'

const FloatingObjects = () => {
  // Use useState to ensure client-side rendering only
  const [isClient, setIsClient] = useState(false)
  
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Only render the content on the client side
  if (!isClient) return <div className="absolute inset-0"></div>;
  
  // Generate objects with random properties
  const objects = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }))

  // Generate triangles with random properties
  const triangles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 25 + 15,
    delay: Math.random() * 3,
  }))

  // Generate squares with random properties
  const squares = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 30 + 20,
    delay: Math.random() * 4,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {objects.map((obj) => (
        <motion.div
          key={obj.id}
          className="absolute rounded-full bg-gradient-to-br from-primary/10 to-blue-500/10 backdrop-blur-sm"
          style={{
            width: obj.size,
            height: obj.size,
            left: `${obj.x}%`,
            top: `${obj.y}%`,
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -100, 50, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: obj.duration,
            delay: obj.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
      
      {/* Additional geometric shapes */}
      {triangles.map((triangle) => (
        <motion.div
          key={`triangle-${triangle.id}`}
          className="absolute w-0 h-0 border-l-[15px] border-r-[15px] border-b-[25px] border-l-transparent border-r-transparent border-b-primary/20"
          style={{
            left: `${triangle.left}%`,
            top: `${triangle.top}%`,
          }}
          animate={{
            x: [0, -80, 120, 0],
            y: [0, 80, -60, 0],
            rotate: [0, 120, 240, 360],
          }}
          transition={{
            duration: triangle.duration,
            delay: triangle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
      
      {/* Floating squares */}
      {squares.map((square) => (
        <motion.div
          key={`square-${square.id}`}
          className="absolute w-8 h-8 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-lg backdrop-blur-sm"
          style={{
            left: `${square.left}%`,
            top: `${square.top}%`,
          }}
          animate={{
            x: [0, 150, -100, 0],
            y: [0, -120, 80, 0],
            rotate: [0, 90, 180, 270, 360],
            scale: [1, 0.5, 1.5, 1],
          }}
          transition={{
            duration: square.duration,
            delay: square.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <CursorTrail />
      <FloatingObjects />
      <div className="mx-auto max-w-[95vw] px-6 py-20 lg:flex lg:items-center lg:justify-between lg:gap-x-10 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-lg lg:flex-shrink-0">
          <motion.h1
            className="mt-10 text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gradient">Carl Janssen Tampus</span>
          </motion.h1>
          <motion.p
            className="mt-6 text-lg leading-8 text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hi! I’m Carl Janssen Tampus, a grad-waiting IT student from Cebu Institute of Technology – University who builds things using frontend and backend technologies. When I’m not coding, I’m usually gaming, cycling, or fixing whatever decided to stop working—from PCs and Android phones to washing machines, bicycles, motorcycles, and even air-cons. Basically, I’m a typical IT student who enjoys solving problems, whether they’re found in code, hardware, or real life 😄
          </motion.p>
          <motion.div
            className="mt-10 flex items-center gap-x-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a
              href="#work"
              className="apple-button"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="text-sm font-semibold leading-6 text-foreground"
            >
              Get in touch <span aria-hidden="true">→</span>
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
