"use client"

import { useState } from "react"
import { useScroll } from "framer-motion"
import Hero from "@/components/hero"
import Navigation from "@/components/navigation"
import About from "@/components/about"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Education from "@/components/education"
import Contact from "@/components/contact"

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero")
  const { scrollY } = useScroll()

  return (
    <div className="bg-background text-foreground overflow-hidden">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="relative">
        <Hero setActiveSection={setActiveSection} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
    </div>
  )
}
