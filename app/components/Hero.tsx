"use client"

import { motion } from "framer-motion"
import CursorTrail from "./CursorTrail"

const FloatingObjects = () => {
  const objects = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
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
      {Array.from({ length: 8 }, (_, i) => (
        <motion.div
          key={`triangle-${i}`}
          className="absolute w-0 h-0 border-l-[15px] border-r-[15px] border-b-[25px] border-l-transparent border-r-transparent border-b-primary/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, -80, 120, 0],
            y: [0, 80, -60, 0],
            rotate: [0, 120, 240, 360],
          }}
          transition={{
            duration: Math.random() * 25 + 15,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
      
      {/* Floating squares */}
      {Array.from({ length: 6 }, (_, i) => (
        <motion.div
          key={`square-${i}`}
          className="absolute w-8 h-8 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-lg backdrop-blur-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, 150, -100, 0],
            y: [0, -120, 80, 0],
            rotate: [0, 90, 180, 270, 360],
            scale: [1, 0.5, 1.5, 1],
          }}
          transition={{
            duration: Math.random() * 30 + 20,
            delay: Math.random() * 4,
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
      <div className="mx-auto max-w-7xl px-6 py-20 lg:flex lg:items-center lg:gap-x-10 lg:px-8">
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
            Full-Stack Developer & UI/UX Designer. I craft elegant digital experiences that solve real problems and 
            delight users through thoughtful design and clean code.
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
          className="mx-auto mt-16 lg:mt-0"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="relative group">
            <motion.div
              className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-3xl blur-xl"
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 1, -1, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <img
              src="/3dImages/laptop/Notebook Low poly_2.PNG"
              alt="3D Laptop Model - Developer Workspace"
              width={600}
              height={600}
              className="relative w-[500px] rounded-2xl shadow-2xl ring-1 ring-primary/20 group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={false}
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
