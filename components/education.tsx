"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ExternalLink } from "lucide-react"

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  const educationData = [
    {
      degree: "Bachelor of Computer Application",
      school: "Dr. B.C. Roy Engineering College",
      year: "2021 - 2024",
      details: "CGPA – 8.04",
    },
    {
      degree: "Higher Secondary Education",
      school: "St. Michael's School",
      year: "2019 - 2021",
      details: "12th Grade – 77%",
    },
  ]

  const achievementsData = [
    {
      title: "Postman API Fundamentals",
      badge: "Student Expert",
      description: "Earned prestigious Postman API Fundamental Student Expert badge",
      link: "https://badges.parchment.com/public/assertions/8lhwUVdqQwaQymnbUVtxZA?identity__email=hitenagar@gmail.com",
    },
    {
      title: "HackerRank",
      badge: "Gold",
      description: "Gold badge in Java Programming",
      link: "https://www.hackerrank.com/profile/hitenagar",
    },
    {
      title: "Hackathon-101",
      badge: "ARC",
      description:
        "Recently participated in Hackathon-101 organized by ARC, where our team built an innovative mental health chatbot designed to help users reduce stress and anxiety.",
      link: "https://www.linkedin.com/posts/hitenagarwal_i-recently-participated-in-hackathon-101-activity-7389906008464113665-a9sn?utm_source=share&utm_medium=member_desktop&rcm=ACoAADmZMhsB8LOKPeb1Plzvv1oOGDouTEdXDAQ",
    },
    {
      title: "OCI Data Science",
      badge: "Certified",
      description:
        "Certified in OCI Data Science with practical skills in building and deploying machine learning models on cloud infrastructure.",
      link: "https://www.linkedin.com/posts/hitenagarwal_oracle-cloud-datascience-activity-7391802911414140928-fMEl?utm_source=share&utm_medium=member_desktop&rcm=ACoAADmZMhsB8LOKPeb1Plzvv1oOGDouTEdXDAQ",
    },
  ]

  return (
    <section id="education" ref={ref} className="min-h-screen flex items-center py-20 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          Education & <span className="text-accent">Achievements</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold mb-12 text-accent">Achievements</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {achievementsData.map((achievement, index) => (
              <motion.a
                key={index}
                href={achievement.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                <div className="border-2 border-accent/30 group-hover:border-accent/60 rounded-xl p-8 text-center transition-all duration-300 h-full flex flex-col items-center justify-center relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="mb-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                      <span className="text-lg font-bold text-accent">★</span>
                    </div>
                  </motion.div>

                  <h4 className="text-lg font-bold mt-4 text-accent">{achievement.title}</h4>
                  <p className="text-sm font-semibold text-foreground/80 mt-2">{achievement.badge}</p>
                  <p className="text-sm text-muted-foreground mt-4 leading-relaxed">{achievement.description}</p>

                  <ExternalLink className="absolute top-4 right-4 w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-12 text-accent">Education</h3>
          <div className="relative space-y-8">
            <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent to-accent/20"></div>

            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                className="relative pl-16"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.15 }}
                  className="absolute left-0 top-0 w-8 h-8 bg-accent rounded-full flex items-center justify-center"
                >
                  <div className="w-3 h-3 bg-background rounded-full"></div>
                </motion.div>

                <div className="bg-card/50 border border-accent/20 rounded-lg p-6 hover:border-accent/50 hover:bg-card/80 transition-all duration-300">
                  <p className="text-sm font-semibold text-accent">{edu.year}</p>
                  <h4 className="text-xl font-bold mt-3">{edu.degree}</h4>
                  <p className="text-muted-foreground mt-2">{edu.school}</p>
                  <p className="text-sm text-accent/80 mt-3 font-medium">{edu.details}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
