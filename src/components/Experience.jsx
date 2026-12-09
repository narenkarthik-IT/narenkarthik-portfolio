import { motion } from 'framer-motion'
import { Cloud, Calendar, Briefcase } from 'lucide-react'

function Experience() {
  return (
    <section id="experience" className="section">
      <motion.div
        className="section-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label" data-agent-target>
          MY JOURNEY
        </p>

        <h2 className="section-title" data-agent-target>
          Internship <span>Experience</span>
        </h2>

        <div className="experience-card">
          <div className="experience-icon">
            <Cloud size={28} />
          </div>

          <div className="experience-content">
            <span className="experience-type" data-agent-target>
              <Briefcase size={14} /> Internship
            </span>

            <h3 data-agent-target>Cloud Computing Intern</h3>
            <h4 data-agent-target>BICS Global</h4>

            <p className="experience-description" data-agent-target>
              Completed an internship focused on Cloud Computing,
              gaining practical exposure to cloud concepts and
              technologies.
            </p>

            <div className="experience-date" data-agent-target>
              <Calendar size={15} />
              Internship Completed
            </div>

            <div className="experience-tags">
              <span data-agent-target>Cloud Computing</span>
              <span data-agent-target>AWS</span>
              <span data-agent-target>Cloud Technologies</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Experience