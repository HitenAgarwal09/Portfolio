"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import Image from "next/image"

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
}

export default function Hero({ setActiveSection }: any) {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6">
      <motion.div variants={heroVariants} initial="hidden" animate="visible" className="text-center max-w-4xl">
        <motion.div variants={itemVariants} className="mb-8 flex justify-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-accent shadow-lg"
          >
            <Image src="/profile.png" alt="Hiten Agarwal" fill className="object-cover" priority />
          </motion.div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6">
          Hiten <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Agarwal</span>
        </motion.h1>

        <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl text-muted-foreground mb-6 font-light">
          AI / ML Learner
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Passionate about machine learning and artificial intelligence. Exploring data science, deep learning, and
          building intelligent applications with Python and modern frameworks.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(104, 211, 211, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveSection("projects")}
            className="px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
          >
            View Projects
          </motion.button>
          <motion.a
            href="https://www.canva.com/design/DAG31G0AliQ/bHxinlHpUCyDz1OQJJg_Gg/view?utm_content=DAG31G0AliQ&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h1d0752a72f"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 transition-colors"
          >
            Download CV
          </motion.a>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="mt-20"
        >
          <ArrowDown className="mx-auto text-accent" size={24} />
        </motion.div>
      </motion.div>
    </section>
  )
}
