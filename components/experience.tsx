"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Briefcase, Calendar, MapPin } from "lucide-react"

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  const experiences = [
    {
      title: "Full Stack Web Developer Intern",
      company: "Calanjiyam Consultancies and Technologies",
      period: "June 2023 - August 2023",
      location: "Remote/On-site",
      description:
        "Developed a comprehensive full-stack application covering both client and admin interfaces, demonstrating proficiency across the entire web development stack.",
      responsibilities: [
        "Frontend development using JavaScript and Bootstrap for responsive user interfaces",
        "Backend development using PHP with MySQL for database management",
        "Implemented essential features including job listing, user authentication, profile management, contact forms, and application tracking",
      ],
      technologies: ["JavaScript", "Bootstrap", "PHP", "MySQL"],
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
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="experience" ref={ref} className="min-h-screen flex items-center py-20 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          Professional <span className="text-accent">Experience</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ x: 8 }}
              className="relative border-l-4 border-accent pl-8 py-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute -left-4 top-6 w-6 h-6 rounded-full bg-accent flex items-center justify-center"
              >
                <Briefcase size={16} className="text-background" />
              </motion.div>

              <div className="bg-card border border-border rounded-lg p-8 hover:border-accent transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-accent">{experience.title}</h3>
                    <p className="text-lg text-muted-foreground mt-1">{experience.company}</p>
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-accent" />
                      {experience.period}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-accent" />
                      {experience.location}
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">{experience.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3">Key Responsibilities:</h4>
                  <ul className="space-y-2">
                    {experience.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                        <span className="text-accent mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
