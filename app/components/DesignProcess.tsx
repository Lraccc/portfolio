"use client"

import { motion } from "framer-motion"

export default function DesignProcess() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Design Process
          </h2>
        </motion.div>

        {/* Mobile: simple vertical list for readability */}
        <div className="space-y-6 md:hidden">
          <div>
            <motion.p
              className="text-xl font-semibold text-primary"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Research & Ideation
            </motion.p>
            <motion.p
              className="text-sm text-muted-foreground max-w-md"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              viewport={{ once: true }}
            >
              I leverage AI tools like ChatGPT to generate prompts and clarify requirements for AI agents, conduct audience interviews, analyze usage data, and benchmark competitors. I use bolt.new to rapidly prototype and generate system flows, ensuring the process is both innovative and efficient. Success metrics and constraints are defined early for realistic, business-aligned scope.
            </motion.p>
          </div>

          <div>
            <motion.p
              className="text-xl font-semibold text-primary"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              Storytelling & System Design
            </motion.p>
            <motion.p
              className="text-sm text-muted-foreground max-w-md"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              viewport={{ once: true }}
            >
              I shape compelling narratives that frame the problem, reveal user motivations, and connect features to outcomes. Using bolt.new, I generate entire system architectures and workflows. AI-driven insights help align stakeholders around a clear vision and value proposition that guides every product decision.
            </motion.p>
          </div>

          <div>
            <motion.p
              className="text-xl font-semibold text-primary"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Design, Build & Iterate
            </motion.p>
            <motion.p
              className="text-sm text-muted-foreground max-w-md"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              viewport={{ once: true }}
            >
              I explore solutions from sketches to interactive prototypes, establishing a cohesive visual language and accessibility standards. Throughout development, I use GitHub Copilot for bug fixing and code suggestions, and iterate with user and AI feedback until the experience is intuitive and delightful.
            </motion.p>
          </div>
        </div>

        {/* Desktop: two-column staggered grid for consistent alignment */}
        <div className="hidden md:grid grid-cols-2 gap-x-24 gap-y-24 items-start">
          <div className="col-start-1 row-start-1 max-w-md">
            <motion.p
              className="text-2xl lg:text-3xl font-semibold text-primary"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Research & Ideation
            </motion.p>
            <motion.p
              className="mt-1 text-sm md:text-base text-muted-foreground max-w-sm"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              viewport={{ once: true }}
            >
              I leverage AI tools like ChatGPT to generate prompts and clarify requirements for AI agents, conduct audience interviews, analyze usage data, and benchmark competitors. I use bolt.new to rapidly prototype and generate system flows, ensuring the process is both innovative and efficient. Success metrics and constraints are defined early for realistic, business-aligned scope.
            </motion.p>
          </div>

          <div className="col-start-2 row-start-2 max-w-md justify-self-end text-right">
            <motion.p
              className="text-2xl lg:text-3xl font-semibold text-primary"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              Storytelling & System Design
            </motion.p>
            <motion.p
              className="mt-1 text-sm md:text-base text-muted-foreground max-w-sm"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              viewport={{ once: true }}
            >
              I shape compelling narratives that frame the problem, reveal user motivations, and connect features to outcomes. Using bolt.new, I generate entire system architectures and workflows. AI-driven insights help align stakeholders around a clear vision and value proposition that guides every product decision.
            </motion.p>
          </div>

          <div className="col-start-1 row-start-3 max-w-md">
            <motion.p
              className="text-2xl lg:text-3xl font-semibold text-primary"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Design, Build & Iterate
            </motion.p>
            <motion.p
              className="mt-1 text-sm md:text-base text-muted-foreground max-w-sm"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              viewport={{ once: true }}
            >
              I explore solutions from sketches to interactive prototypes, establishing a cohesive visual language and accessibility standards. Throughout development, I use GitHub Copilot for bug fixing and code suggestions, and iterate with user and AI feedback until the experience is intuitive and delightful.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}

