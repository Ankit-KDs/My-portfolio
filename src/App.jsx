import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import ProjectModal from './components/ProjectModal'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FFFFFF] text-[#0E0E0E] flex flex-col">
        <ScrollProgress />
        <Navbar />

        <main className="relative z-10 flex-1">
          <Hero />
          <Projects onSelectProject={setSelectedProject} />
          <About />
          <Skills />
          <Achievements />
          <Contact />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  )
}
