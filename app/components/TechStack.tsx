"use client"

import { motion } from "framer-motion"
import { CodeBracketIcon, CpuChipIcon, ServerIcon, CircleStackIcon, WrenchScrewdriverIcon, CommandLineIcon, CloudIcon, PencilSquareIcon, ShieldCheckIcon, BeakerIcon } from "@heroicons/react/24/outline"
import { TechIcon } from "@/lib/techIcons"

const techStack = [
  {
    category: "Frontend",
    icon: <CodeBracketIcon className="h-6 w-6" />,
    items: ["React + Vite", "Next.js"]
  },
  {
    category: "Frameworks / Libraries",
    icon: <WrenchScrewdriverIcon className="h-6 w-6" />,
    items: ["Tailwind CSS", "shadcn/ui", "3js", "Axios", "Hibernate", "State Management", "Component Design"]
  },
  {
    category: "Backend",
    icon: <ServerIcon className="h-6 w-6" />,
    items: ["Node.js", "NestJS", "Spring Boot"]
  },
  {
    category: "Database",
    icon: <CircleStackIcon className="h-6 w-6" />,
    items: ["MySQL", "MongoDB", "Supabase"]
  },
  {
    category: "Authentication & Security",
    icon: <ShieldCheckIcon className="h-6 w-6" />,
    items: ["JWT", "OAuth", "Sessions / Cookies", "Role-Based Access (RBAC)"]
  },
  {
    category: "Testing",
    icon: <BeakerIcon className="h-6 w-6" />,
    items: ["Unit Testing", "Integration Testing", "API Testing", "End-to-End Testing"]
  },
  {
    category: "Cloud & DevOps",
    icon: <CpuChipIcon className="h-6 w-6" />,
    items: ["Docker", "Google Cloud Platform", "Microsoft Azure"]
  },
  {
    category: "Version Control",
    icon: <CommandLineIcon className="h-6 w-6" />,
    items: ["Git", "GitHub"]
  },
  {
    category: "Deployment & Hosting",
    icon: <CloudIcon className="h-6 w-6" />,
    items: ["Vercel", "Render"]
  },
  {
    category: "Design & IDE Tools",
    icon: <PencilSquareIcon className="h-6 w-6" />,
    items: ["Figma", "Canva", "VS Code + Claude Code", "bolt.new"]
  }
]

export default function TechStack() {
  return (
    <section id="skills" className="scroll-mt-24 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="eyebrow mb-4">Skills</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 mt-4">
            <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techStack.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group glow-card glass-card rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center gap-3 border-b border-border/60 pb-4">
                <div className="p-2.5 bg-gradient-to-br from-primary/20 to-blue-500/10 rounded-xl text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  {category.icon}
                </div>
                <h3 className="text-base font-extrabold uppercase tracking-wide text-gradient">{category.category}</h3>
              </div>
              <ol className="space-y-3">
                {category.items.map((item, i) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-5 shrink-0 text-sm font-bold text-primary tabular-nums">{i + 1}.</span>
                    <TechIcon tech={item} className="h-5 w-5 flex-shrink-0" />
                  </li>
                ))}
              </ol>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
