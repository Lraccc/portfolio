"use client"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion"

const timelineEvents = [
  {
    year: 2022,
    title: "Studied at Cebu Institute of Technology – University",
    description: "Course taken: Bachelor of Science in Information Technology (BSIT)",
    details:
      "Pursuing a comprehensive education in IT, covering both theoretical foundations and practical skills in web development, programming, and systems management.",
  },
  {
    year: 2023,
    title: "Started Programming Journey",
    description: "CBegan learning web development with HTML, CSS, and JavaScript.",
    details:
      "Started with online courses and tutorials, building my first websites and discovering my passion for creating digital experiences that solve real problems.",
  },
  {
    year: 2024,
    title: "Full-Stack Development",
    description: "Expanded into backend development with Node.js and database management.",
    details:
      "Learned server-side technologies, API development, and database design, enabling me to build complete web applications from concept to deployment.",
  },
  {
    year: 2025,
    title: "React & Modern Frameworks",
    description: "Mastered React, Next.js, and modern development workflows.",
    details:
      "Specialized in React ecosystem, learning state management, testing, and deployment strategies while building complex single-page applications.",
  },
  {
    year: 2026,
    title: "Graduation and First Job",
    description: "Graduated with a BS in Information Technology and began my tech career.",
    details:
        "Completed my degree and secured a role as a junior developer, applying my skills in real-world projects, collaborating with teams, and gaining professional experience.",
  },
  {
    year: 2027,
    title: "Growth and Specialization",
    description: "Focused on professional growth and explored new tech domains.",
    details:
        "Worked on larger projects, deepened my expertise in cloud services and DevOps, and considered certification paths like AWS, Google Cloud, or cybersecurity to expand my impact and career opportunities.",
  },
]

const FlowerIcon = ({ progress }: { progress: number }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-6 h-6"
    style={{ transform: `scale(${progress})` }}
  >
    <path
      d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"
      stroke="currentColor"
      strokeWidth="2"
      fill="currentColor"
    />
  </svg>
)

export default function Timeline() {
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section ref={containerRef} className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow mb-4">Timeline</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
            <span className="text-gradient">My Journey</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">The evolution of my development career and key milestones</p>
        </motion.div>

        <div className="relative">
          {/* Static track */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary/10" />
          {/* Animated progress line that fills as you scroll */}
          <motion.div
            className="absolute left-1/2 top-0 transform -translate-x-1/2 w-0.5 h-full origin-top bg-gradient-to-b from-primary via-blue-500 to-violet-500"
            style={{ scaleY: scaleX }}
          />

          {/* Star icon */}
          <motion.div
            className="sticky top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-primary"
            style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
          >
            <FlowerIcon progress={useTransform(scrollYProgress, [0, 1], [0.5, 1]) as any} />
          </motion.div>

          {timelineEvents.map((event, index) => (
            <TimelineEvent
              key={event.year}
              event={event}
              index={index}
              isExpanded={expandedEvent === index}
              onToggle={() => setExpandedEvent(expandedEvent === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineEvent({
  event,
  index,
  isExpanded,
  onToggle,
}: {
  event: (typeof timelineEvents)[0]
  index: number
  isExpanded: boolean
  onToggle: () => void
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <motion.div
      ref={ref}
      className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? "flex-row-reverse" : ""}`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
    >
      <div className="w-5/12" />
      <div className="z-20">
        <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-full ring-4 ring-primary/20 shadow-[0_0_20px_hsl(var(--primary)/0.6)]">
          <div className="w-3 h-3 bg-background rounded-full" />
        </div>
      </div>
      <motion.div
        className="w-5/12 cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
      >
        <div className="glow-card glass-card p-5 rounded-2xl shadow-md">
          <span className="font-bold text-primary">{event.year}</span>
          <h3 className="text-lg font-semibold mb-1">{event.title}</h3>
          <p className="text-muted-foreground">{event.description}</p>
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="mt-2 text-sm text-muted-foreground">{event.details}</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
