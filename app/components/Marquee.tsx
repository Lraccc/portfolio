"use client"

import { motion } from "framer-motion"

export default function Marquee() {
  return (
    <div className="relative w-full overflow-hidden py-16 space-y-4" aria-hidden="true">
      {/* Edge fade so text dissolves into the background on both sides */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />

      {/* Row 1 – outlined text, scrolls left */}
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, ease: "linear", duration: 22 }}
      >
        {[...Array(4)].map((_, index) => (
          <div key={index} className="flex items-center mx-4">
            <span
              className="text-7xl sm:text-8xl md:text-9xl font-bold text-transparent px-4"
              style={{
                WebkitTextStroke: "1px rgb(156 163 175)", // tailwind gray-400
              }}
            >
              Developer • Designer • Problem Solver
            </span>
          </div>
        ))}
      </motion.div>

      {/* Row 2 – gradient-filled text, scrolls right */}
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, ease: "linear", duration: 28 }}
      >
        {[...Array(4)].map((_, index) => (
          <div key={index} className="flex items-center mx-4">
            <span className="text-7xl sm:text-8xl md:text-9xl font-bold px-4 text-gradient-animated">
              React • Next.js • Node • Spring Boot
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
