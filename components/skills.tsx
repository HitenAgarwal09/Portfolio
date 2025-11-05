"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  const skillCategories = [
    {
      title: "Languages",
      skills: ["JavaScript", "Python", "Java", "PHP", "TypeScript"],
    },
    {
      title: "Frontend",
      skills: ["React.js", "HTML/CSS", "Bootstrap", "Tailwind CSS"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "REST API", "PHP", "Express"],
    },
    {
      title: "Database",
      skills: ["MySQL", "Oracle", "MongoDB"],
    },
    {
      title: "AI & Data Science",
      skills: ["NumPy", "Pandas", "Matplotlib"],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="skills" ref={ref} className="min-h-screen flex items-center py-20 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          Technical <span className="text-accent">Skills</span>
        </motion.h2>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-12"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="bg-card border border-border rounded-lg p-8 hover:border-accent transition-colors"
            >
              <h3 className="text-2xl font-bold mb-6 text-accent">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-4 py-2 bg-background border border-border rounded-full text-sm font-medium hover:bg-accent/10 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
