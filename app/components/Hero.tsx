"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import CursorTrail from "./CursorTrail"
import ScrollVideoHero from "./ScrollVideoHero"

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

export default function Hero() {
  return (
    <>
      <CursorTrail />
      <ScrollVideoHero videoSrc="/videos/laptop-animation.mp4">
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for opportunities
            </span>
          </motion.div>
          <motion.h1
            className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="text-gradient">Carl Janssen Tampus</span>
          </motion.h1>
          <motion.p
            className="mt-4 text-2xl sm:text-3xl font-semibold text-white/80"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <RotatingRole />
          </motion.p>
          <motion.p
            className="mt-6 max-w-xl text-lg leading-8 text-white/70"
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
              className="group text-sm font-semibold leading-6 text-white transition-colors hover:text-primary"
            >
              Get in touch{" "}
              <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>
        </div>
      </ScrollVideoHero>
    </>
  )
}
