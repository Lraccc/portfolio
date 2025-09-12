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
          <motion.p
            className="text-xl font-semibold text-primary"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Research
          </motion.p>
          <motion.p
            className="text-xl font-semibold text-primary"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            StoryTelling
          </motion.p>
          <motion.p
            className="text-xl font-semibold text-primary"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            Design
          </motion.p>
        </div>

        {/* Desktop: staggered layout to match reference positioning */}
        <div className="relative hidden md:block md:h-72 lg:h-80">
          <motion.p
            className="absolute top-0 left-0 text-2xl lg:text-3xl font-semibold text-primary"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Research
          </motion.p>

          <motion.p
            className="absolute top-1/3 right-6 lg:right-12 text-2xl lg:text-3xl font-semibold text-primary"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
         >
            StoryTelling
          </motion.p>

          <motion.p
            className="absolute bottom-0 left-4 lg:left-8 text-2xl lg:text-3xl font-semibold text-primary"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            Design
          </motion.p>
        </div>
      </div>
    </section>
  )
}

