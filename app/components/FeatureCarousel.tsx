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
    description: "React Native and Android development for cross-platform mobile apps.",
    icon: "📱",
  },
  {
    title: "Video Editing",
    description: "Creating engaging visual content with Capcut and After Effects.",
    icon: "🎬",
  }
]

export default function SkillsCarousel() {
  const [width, setWidth] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const carousel = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const controls = useAnimation()

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth)
    }
  }, [])

  // Track the active index based on scroll position
  useEffect(() => {
    const unsubscribe = x.onChange((latest) => {
      if (carousel.current) {
        const cardWidth = 300 + 16 * 2 // card width + margins
        const newIndex = Math.round(Math.abs(latest) / cardWidth)
        setActiveIndex(Math.min(newIndex, skills.length - 1))
      }
    })
    return () => unsubscribe()
  }, [x])

  const handleDragEnd = () => {
    const currentX = x.get()
    if (currentX > 0) {
      controls.start({ x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } })
    } else if (currentX < -width) {
      controls.start({ x: -width, transition: { type: "spring", stiffness: 300, damping: 30 } })
    }
  }

  const scrollToCard = (index: number) => {
    const cardWidth = 300 + 16 * 2 // card width + margins
    const newX = -index * cardWidth
    controls.start({ 
      x: Math.max(-width, Math.min(0, newX)), 
      transition: { type: "spring", stiffness: 300, damping: 30 } 
    })
    setActiveIndex(index)
  }

  const nextCard = () => {
    scrollToCard(Math.min(activeIndex + 1, skills.length - 1))
  }

  const prevCard = () => {
    scrollToCard(Math.max(activeIndex - 1, 0))
  }

  return (
    <div className="py-20 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">My Expertise</h2>
        
        {/* Carousel container with swipe hint */}
        <div className="relative">
          {/* Left/right navigation arrows */}
          <button 
            onClick={prevCard}
            disabled={activeIndex === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm shadow-md -ml-5 ${activeIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-background cursor-pointer'}`}
            aria-label="Previous card"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          
          <button 
            onClick={nextCard}
            disabled={activeIndex >= skills.length - 1}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm shadow-md -mr-5 ${activeIndex >= skills.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-background cursor-pointer'}`}
            aria-label="Next card"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          
          {/* Swipe hint overlay */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 hover:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-primary/10 to-transparent"></div>
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-primary/10 to-transparent"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs text-foreground/70 bg-background/80 px-2 py-1 rounded-md backdrop-blur-sm">
              ← Swipe →
            </div>
          </div>
          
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
                  className="min-w-[300px] h-auto min-h-[400px] p-8 m-4 bg-background rounded-3xl shadow-lg flex flex-col hover-lift transition-all duration-300 ease-in-out border-2 border-transparent hover:border-primary/10"
                >
                  <div>
                    <div className="text-4xl mb-4">{skill.icon}</div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">{skill.title}</h3>
                    <p className="text-muted-foreground">{skill.description}</p>
                  </div>
                  <div className="mt-auto pt-6">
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
    </div>
  )
}
