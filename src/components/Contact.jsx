import { motion } from 'framer-motion'

import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'

const EMAIL = 'narenkarthik.it@gmail.com'

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault()

    const form = e.target

    const name = form.name.value
    const email = form.email.value
    const subject = form.subject.value
    const message = form.message.value

    const mailtoLink =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      )}`

    window.location.href = mailtoLink
  }

  return (
    <section className="contact-section section-padding" id="contact">

      <div className="section-heading">

        <span data-agent-target>GET IN TOUCH</span>

        <h2 data-agent-target>
          Let's Work <span className="gradient-text">Together</span>
        </h2>

        <p data-agent-target>
          Have an opportunity or interesting project?
          I'd love to hear from you.
        </p>

      </div>

      <div className="contact-container">

        {/* LEFT SIDE */}

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <h3 data-agent-target>Let's Connect</h3>

          <p data-agent-target>
            I'm interested in software development opportunities,
            internships, cloud technologies and collaborative projects.
          </p>

          {/* EMAIL */}

          <a
            href={`mailto:${EMAIL}`}
            className="contact-info-item"
            data-agent-target
          >

            <div className="contact-info-icon">
              <Mail size={22} />
            </div>

            <div>
              <span data-agent-target>Email</span>
              <h4 data-agent-target>{EMAIL}</h4>
            </div>

            <ArrowUpRight size={18} />

          </a>

          {/* LOCATION */}

          <div className="contact-info-item">

            <div className="contact-info-icon">
              <MapPin size={22} />
            </div>

            <div>
              <span data-agent-target>Location</span>
              <h4 data-agent-target>Chennai, Tamil Nadu, India</h4>
            </div>

          </div>

          {/* SOCIAL LINKS */}

          <div className="contact-socials">

            <a
              href="https://github.com/narenkarthik-IT"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              data-agent-target
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/narenkarthik-s-3b78a2376/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              data-agent-target
            >
              <FaLinkedin size={21} />
            </a>

          </div>

        </motion.div>

        {/* RIGHT SIDE - CONTACT FORM */}

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <h3 data-agent-target>Send Me a Message</h3>

          <div className="contact-input-group">

            <label>Your Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
            />

          </div>

          <div className="contact-input-group">

            <label>Your Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />

          </div>

          <div className="contact-input-group">

            <label>Subject</label>

            <input
              type="text"
              name="subject"
              placeholder="What is this about?"
              required
            />

          </div>

          <div className="contact-input-group">

            <label>Message</label>

            <textarea
              name="message"
              rows="5"
              placeholder="Write your message..."
              required
            />

          </div>

          <button
            type="submit"
            className="contact-submit-btn"
          >

            Send Message

            <Send size={17} />

          </button>

        </motion.form>

      </div>

    </section>
  )
}

export default Contact