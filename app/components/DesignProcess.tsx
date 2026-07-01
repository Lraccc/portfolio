"use client"

import { motion } from "framer-motion"
import { LightBulbIcon, Squares2X2Icon, RocketLaunchIcon } from "@heroicons/react/24/outline"

const steps = [
  {
    number: "01",
    title: "Research & Ideation",
    icon: LightBulbIcon,
    description:
      "I leverage AI tools like ChatGPT to generate prompts and clarify requirements for AI agents, conduct audience interviews, analyze usage data, and benchmark competitors. I use bolt.new to rapidly prototype and generate system flows, ensuring the process is both innovative and efficient. Success metrics and constraints are defined early for realistic, business-aligned scope.",
  },
  {
    number: "02",
    title: "Storytelling & System Design",
    icon: Squares2X2Icon,
    description:
      "I shape compelling narratives that frame the problem, reveal user motivations, and connect features to outcomes. Using bolt.new, I generate entire system architectures and workflows. AI-driven insights help align stakeholders around a clear vision and value proposition that guides every product decision.",
  },
  {
    number: "03",
    title: "Design, Build & Iterate",
    icon: RocketLaunchIcon,
    description:
      "I explore solutions from sketches to interactive prototypes, establishing a cohesive visual language and accessibility standards. Throughout development, I use GitHub Copilot for bug fixing and code suggestions, and iterate with user and AI feedback until the experience is intuitive and delightful.",
  },
]

export default function DesignProcess() {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Faint dotted texture, faded toward the edges */}
      <div
        className="pointer-events-none absolute inset-0 bg-dots opacity-[0.15]"
        style={{
          maskImage: "radial-gradient(ellipse 60% 55% at 50% 45%, #000 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 55% at 50% 45%, #000 30%, transparent 100%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow mb-4">How I Work</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
            <span className="text-gradient">Design Process</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From the first spark of an idea to a shipped, polished experience — three steps I move through on every build.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line linking the numbered nodes (from first node center to last) */}
          <div className="hidden md:block absolute top-6 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-primary via-blue-500 to-violet-500 opacity-40" />

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.number}
                  className="group relative flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  {/* Numbered node sitting on the connector line */}
                  <div className="relative z-10 mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-blue-500 font-bold text-primary-foreground shadow-lg shadow-primary/40 ring-8 ring-background transition-transform duration-300 group-hover:scale-110">
                    {step.number}
                  </div>

                  {/* Step card */}
                  <div className="glow-card glass-card w-full rounded-2xl p-6">
                    <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-blue-500/10 text-primary transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold text-foreground">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
