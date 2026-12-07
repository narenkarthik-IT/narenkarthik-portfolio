import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Download,
  Code2,
  Cloud,
  Terminal
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'

const Hero = () => {
  return (
    <section className="hero" id="home">

      <div className="hero-background">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="grid-background"></div>
      </div>

      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO INTERNSHIP OPPORTUNITIES
          </div>

          <p className="hero-greeting">HELLO, PROFESSIONALS! I'M</p>

          <h1>
            Narenkarthik
            <br />
            <span className="gradient-text">S.</span>
          </h1>

          <h2>
            Aspiring Software <span>Developer</span>
          </h2>

          <p className="hero-description">
            I'm a B.Tech Information Technology student passionate
            about building software solutions, developing with Python,
            and exploring cloud technologies. I love turning ideas
            into meaningful digital experiences.
          </p>

          <div className="hero-tags">
            <span><Code2 size={16} /> Python Development</span>
            <span><Cloud size={16} /> AWS Cloud</span>
            <span><Terminal size={16} /> Software Engineering</span>
          </div>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={19} />
            </a>

            <a href="/resume.pdf" download className="secondary-btn">
              Download Resume
            </a>

          </div>

          <div className="hero-socials">

            <span>CONNECT WITH ME</span>

            <a
              href="https://github.com/narenkarthik-IT"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/narenkarthik-s-3b78a2376/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={21} />
            </a>

          </div>

        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="profile-card">

            <div className="card-top">
              <span className="card-dot"></span>
              <span>DEVELOPER_PROFILE</span>
            </div>

            <div className="profile-symbol">
              N<span>.</span>
            </div>

            <h3>Narenkarthik S</h3>
            <p>Software Developer in Progress</p>

            <div className="profile-divider"></div>

            <div className="profile-info">
              <div>
                <span>EDUCATION</span>
                <strong>B.Tech IT</strong>
              </div>

              <div>
                <span>GRADUATION</span>
                <strong>2028</strong>
              </div>

              <div>
                <span>FOCUS</span>
                <strong>Software & Cloud</strong>
              </div>
            </div>

            <div className="card-footer">
              <span>BUILDING THE FUTURE</span>
              <span>01 / 01</span>
            </div>

          </div>

        </motion.div>

      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  )
}

export default Hero