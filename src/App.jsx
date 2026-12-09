import Projects from './components/Projects'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Experience from './components/Experience'
import Contact from './components/Contact'
import GlobalAgents from './components/GlobalAgents'

import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />

      {/* Global multi-cursor system */}
      <GlobalAgents />
    </>
  )
}

export default App