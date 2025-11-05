"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ExternalLink, Github } from "lucide-react"

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  const projects = [
    {
      title: "Voice Calculator",
      description:
        "A calculator application utilizing the speech recognition API, allowing users to perform calculations using voice commands.",
      technologies: ["JavaScript", "Speech API", "HTML/CSS"],
      link: "https://hitenagarwal09.github.io/VoiceCal/",
      github: false,
    },
    {
      title: "HealthHarbor",
      description:
        "A platform allowing patients to search for doctors and book appointments. I contributed to the frontend development using React and TypeScript.",
      technologies: ["React", "TypeScript", "Vercel"],
      link: "https://health-harbor-beta.vercel.app",
      github: false,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" ref={ref} className="min-h-screen flex items-center py-20 px-6 bg-card">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          Featured <span className="text-accent">Projects</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(104, 211, 211, 0.1)" }}
              className="bg-background border border-border rounded-lg p-8 hover:border-accent transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-2xl font-bold mb-3 text-accent">{project.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span key={tech} className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full">
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 4 }}
                  className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium transition-colors"
                >
                  {project.github ? (
                    <>
                      <Github size={18} />
                      View on GitHub
                    </>
                  ) : (
                    <>
                      <ExternalLink size={18} />
                      View Live
                    </>
                  )}
                </motion.a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
