"use client"

import { motion } from "framer-motion"
import { Mail, Phone, Linkedin, Github } from "lucide-react"
import { useInView } from "react-intersection-observer"

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "hitenagar@gmail.com",
      link: "mailto:hitenagar@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "6363156098",
      link: "tel:6363156098",
    },
  ]

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/hitenagarwal",
    },
    {
      icon: Github,
      label: "GitHub",
      link: "https://www.hackerrank.com/profile/hitenagar",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="contact" ref={ref} className="min-h-screen flex items-center py-20 px-6 bg-card">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-8 text-center"
        >
          Get in <span className="text-accent">Touch</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-lg text-muted-foreground mb-16 max-w-2xl mx-auto"
        >
          I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-16"
        >
          {contactMethods.map((method) => {
            const Icon = method.icon
            return (
              <motion.a
                key={method.label}
                variants={itemVariants}
                href={method.link}
                whileHover={{ scale: 1.05, y: -4 }}
                className="bg-background border border-border rounded-lg p-8 text-center hover:border-accent transition-colors"
              >
                <Icon className="mx-auto mb-4 text-accent" size={32} />
                <p className="text-sm text-muted-foreground mb-2">{method.label}</p>
                <p className="font-semibold">{method.value}</p>
              </motion.a>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center gap-8"
        >
          {socialLinks.map((social) => {
            const Icon = social.icon
            return (
              <motion.a
                key={social.label}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 bg-card border border-border rounded-lg text-accent hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Icon size={24} />
              </motion.a>
            )
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16 pt-12 border-t border-border"
        >
          <p className="text-muted-foreground">© 2025 Hiten Agarwal. All rights reserved.</p>
        </motion.div>
      </div>
    </section>
  )
}
