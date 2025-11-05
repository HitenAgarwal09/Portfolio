"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section id="about" ref={ref} className="min-h-screen flex items-center py-20 px-6 bg-card">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            About <span className="text-accent">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate full-stack web developer from West Bengal with a strong foundation in computer science.
                My journey in tech has been driven by a curiosity to solve real-world problems through elegant code.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I specialize in building modern web applications using React, TypeScript, and Node.js. I'm particularly
                interested in creating intuitive user interfaces and scalable backend systems.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-background rounded-lg p-8 border border-border"
            >
              <h3 className="text-2xl font-bold mb-6 text-accent">Career Objective</h3>
              <p className="text-muted-foreground leading-relaxed">
                A highly motivated and enthusiastic individual seeking a challenging role in the field of computer
                applications where I can utilize my technical skills and knowledge to contribute to the growth and
                success of the organization.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
