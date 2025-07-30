"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useAnimation, useMotionValue } from "framer-motion"

const skills = [
  {
    title: "Frontend Development",
    description: "React, Next.js, TypeScript, and modern CSS frameworks for responsive UIs.",
    icon: "⚛️",
  },
  {
    title: "Backend Development",
    description: "Node.js, Python, databases, and API design for scalable applications.",
    icon: "⚙️",
  },
  {
    title: "UI/UX Design",
    description: "User-centered design with Figma, prototyping, and design systems.",
    icon: "🎨",
  },
  {
    title: "Mobile Development",
    description: "React Native and responsive web apps for cross-platform experiences.",
    icon: "📱",
  },
  {
    title: "DevOps & Deployment",
    description: "CI/CD, cloud platforms, and performance optimization strategies.",
    icon: "🚀",
  },
  {
    title: "Problem Solving",
    description: "Analytical thinking and creative solutions for complex challenges.",
    icon: "🧩",
  },
]

export default function SkillsCarousel() {
  const [width, setWidth] = useState(0)
  const carousel = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const controls = useAnimation()

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth)
    }
  }, [])

  const handleDragEnd = () => {
    const currentX = x.get()
    if (currentX > 0) {
      controls.start({ x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } })
    } else if (currentX < -width) {
      controls.start({ x: -width, transition: { type: "spring", stiffness: 300, damping: 30 } })
    }
  }

  return (
    <div className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">My Expertise</h2>
        <motion.div ref={carousel} className="cursor-grab overflow-hidden">
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            whileTap={{ cursor: "grabbing" }}
            animate={controls}
            style={{ x }}
            onDragEnd={handleDragEnd}
            className="flex"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="min-w-[300px] h-[400px] p-8 m-4 bg-background rounded-3xl shadow-lg flex flex-col justify-between hover-lift transition-all duration-300 ease-in-out border-2 border-transparent hover:border-primary/10"
              >
                <div>
                  <div className="text-4xl mb-4">{skill.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">{skill.title}</h3>
                  <p className="text-muted-foreground">{skill.description}</p>
                </div>
                <div className="mt-4">
                  <a
                    href="#work"
                    className="text-primary hover:underline"
                  >
                    Learn more →
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
