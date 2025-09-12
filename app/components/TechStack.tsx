"use client"

import { motion } from "framer-motion"
import { CodeBracketIcon, CpuChipIcon, ServerIcon, CircleStackIcon, WrenchScrewdriverIcon, CommandLineIcon, CloudIcon, PencilSquareIcon } from "@heroicons/react/24/outline"
import { TechIcon } from "@/lib/techIcons"

const techStack = [
  {
    category: "Frontend",
    icon: <CodeBracketIcon className="h-6 w-6" />,
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React + Vite", "Next.js"]
  },
  {
    category: "Backend",
    icon: <ServerIcon className="h-6 w-6" />,
    items: ["Node.js", "Spring Boot", "Express"]
  },
  {
    category: "Database",
    icon: <CircleStackIcon className="h-6 w-6" />,
    items: ["MySQL", "MongoDB"]
  },
  {
    category: "Frameworks / Libraries",
    icon: <WrenchScrewdriverIcon className="h-6 w-6" />,
    items: ["Bootstrap", "Tailwind CSS", "Axios", "Hibernate"]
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
    items: ["Vercel", "Netlify", "Firebase Hosting", "Render"]
  },
  {
    category: "Design & IDE Tools",
    icon: <PencilSquareIcon className="h-6 w-6" />,
    items: ["Figma", "Canva", "IntelliJ IDEA", "VS Code", "CursorAI", "Windsurf"]
  }
]

export default function TechStack() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Tech Stack</h2>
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
              className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold">{category.category}</h3>
              </div>
              <ul className="space-y-3">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <TechIcon tech={item} className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
