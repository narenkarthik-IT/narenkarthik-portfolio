import { motion } from 'framer-motion'

import {
  ArrowUpRight,
  Download,
  Code2,
  Cloud,
  Terminal,
  Activity,
  Cpu
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* Background */}
      <div className="hero-background">
        <div className="grid-background"></div>
        <div className="hero-glow"></div>
      </div>

      <div className="hero-container">

        {/* LEFT: INTRODUCTION */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="availability" data-agent-target>
            <span className="status-dot"></span>
            AVAILABLE FOR INTERNSHIP OPPORTUNITIES
          </div>

          <p className="hero-greeting" data-agent-target>
            HELLO, I'M
          </p>

          <h1 data-agent-target>
            Narenkarthik
            <br />
            <span className="hero-name-accent">S.</span>
          </h1>

          <h2 data-agent-target>
            Aspiring Software <span>Engineer</span>
          </h2>

          <p className="hero-description" data-agent-target>
            B.Tech Information Technology student focused on
            building software solutions with Python, exploring
            AWS cloud architecture, and developing practical
            applications that solve real-world problems.
          </p>

          <div className="hero-tags">
            <span data-agent-target>
              <Code2 size={16} />
              Python Development
            </span>

            <span data-agent-target>
              <Cloud size={16} />
              AWS Cloud
            </span>

            <span data-agent-target>
              <Terminal size={16} />
              Software Engineering
            </span>
          </div>

          <div className="hero-buttons">
            <a
              href="#projects"
              className="primary-btn"
              data-agent-target
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="secondary-btn"
              data-agent-target
            >
              <Download size={17} />
              Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <span data-agent-target>FIND ME ONLINE</span>

            <a
              href="https://github.com/narenkarthik-IT"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/narenkarthik-s-3b78a2376/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
          </div>
        </motion.div>

        {/* RIGHT: INTERACTIVE WORKSPACE */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="workspace">

            {/* Window header */}
            <div className="workspace-header">
              <div className="window-controls">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div
                className="workspace-title"
                data-agent-target
              >
                NAREN / DEVELOPMENT_WORKSPACE
              </div>

              <div
                className="workspace-status"
                data-agent-target
              >
                <span></span>
                LIVE
              </div>
            </div>

            {/* Workspace information */}
            <div className="workspace-toolbar">
              <div>
                <Terminal size={15} />
                <span data-agent-target>main.py</span>
              </div>

              <span data-agent-target>PYTHON</span>
            </div>

            {/* Code editor */}
            <div className="code-editor">

              <div className="code-line" data-agent-target>
                <span className="line-number">01</span>
                <span className="code-purple">class</span>
                <span className="code-yellow"> Developer</span>:
              </div>

              <div className="code-line" data-agent-target>
                <span className="line-number">02</span>
                <span className="code-indent"></span>
                <span className="code-purple">def</span>
                <span className="code-blue"> __init__</span>(self):
              </div>

              <div className="code-line" data-agent-target>
                <span className="line-number">03</span>
                <span className="code-indent double"></span>
                self.name =
                <span className="code-green"> "Narenkarthik"</span>
              </div>

              <div className="code-line" data-agent-target>
                <span className="line-number">04</span>
                <span className="code-indent double"></span>
                self.role =
                <span className="code-green"> "Software Engineer"</span>
              </div>

              <div className="code-line" data-agent-target>
                <span className="line-number">05</span>
                <span className="code-indent double"></span>
                self.focus = [
              </div>

              <div className="code-line" data-agent-target>
                <span className="line-number">06</span>
                <span className="code-indent triple"></span>
                <span className="code-green">"Python"</span>,
              </div>

              <div className="code-line" data-agent-target>
                <span className="line-number">07</span>
                <span className="code-indent triple"></span>
                <span className="code-green">"AWS Cloud"</span>,
              </div>

              <div className="code-line" data-agent-target>
                <span className="line-number">08</span>
                <span className="code-indent triple"></span>
                <span className="code-green">"Software Development"</span>
              </div>

              <div className="code-line" data-agent-target>
                <span className="line-number">09</span>
                <span className="code-indent double"></span>
                ]
              </div>

              <div className="code-line code-active" data-agent-target>
                <span className="line-number">10</span>
                <span className="code-purple">return</span>
                <span className="code-yellow"> build_something_great()</span>
                <span className="typing-caret"></span>
              </div>
            </div>

            {/* Workspace footer */}
            <div className="workspace-footer">
              <div data-agent-target>
                <Activity size={14} />
                VISUAL SESSION
              </div>

              <div data-agent-target>
                <Cpu size={14} />
                BUILDING IN PUBLIC
              </div>
            </div>
          </div>

          {/* Floating information */}
          <div
            className="floating-label floating-label-top"
            data-agent-target
          >
            <span className="floating-dot"></span>
            PYTHON DEVELOPER
          </div>

          <div
            className="floating-label floating-label-bottom"
            data-agent-target
          >
            <Cloud size={15} />
            AWS CLOUD
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-bottom">
        <span data-agent-target>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  )
}

export default Hero
