import { motion } from 'framer-motion'

import {
  GraduationCap,
  Award,
  Cloud,
  Mic,
  Code2,
  BrainCircuit,
  ExternalLink
} from 'lucide-react'

// CERTIFICATIONS

const certificates = [
  {
    title: 'AWS Cloud Practitioner Essentials',
    organization: 'Amazon Web Services',
    category: 'AWS / CLOUD',
    file: '/certificates/aws-cloud-practitioner.pdf',
    icon: <Cloud size={25} />
  },
  {
    title: 'Cloud Computing',
    organization: 'NPTEL',
    category: 'CLOUD TECHNOLOGY',
    file: '/certificates/nptel-cloud-computing.pdf',
    icon: <Cloud size={25} />
  },
  {
    title: 'Technology – Value Added Course',
    organization: 'IAT',
    category: 'TECHNICAL LEARNING',
    file: '/certificates/iat-technology-value-added.pdf',
    icon: <Code2 size={25} />
  },
  {
    title: 'Communication in English',
    organization: 'NPTEL',
    category: 'COMMUNICATION',
    file: '/certificates/nptel-communication-english.pdf',
    icon: <Mic size={25} />
  }
]

const Education = () => {
  return (
    <section
      className="education-section section-padding"
      id="education"
    >

      {/* SECTION HEADING */}

      <div className="section-heading">

        <span>MY ACADEMIC BACKGROUND</span>

        <h2>
          Education & <span className="gradient-text">Certifications</span>
        </h2>

        <p>
          Building knowledge through education and continuous learning.
        </p>

      </div>

      {/* EDUCATION */}

      <div className="education-container">

        <h3 className="education-subtitle">
          <GraduationCap size={23} />
          Education
        </h3>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="education-icon">
            <GraduationCap size={30} />
          </div>

          <div className="education-details">

            <span className="education-status">
              CURRENTLY PURSUING
            </span>

            <h3>Bachelor of Technology</h3>

            <h4>Information Technology</h4>

            <p>
              Vel Tech Multi Tech Dr. Rangarajan Dr. Sakunthala
              Engineering College
            </p>

            <div className="education-duration">
              2024 – 2028
            </div>

          </div>

        </motion.div>

      </div>

      {/* CERTIFICATIONS */}

      <div className="certifications-container">

        <h3 className="education-subtitle">
          <Award size={23} />
          Certifications
        </h3>

        <div className="certifications-grid">

          {certificates.map((certificate, index) => (

            <motion.div
              className="certificate-card"
              key={certificate.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12
              }}
            >

              <div className="certificate-icon">
                {certificate.icon}
              </div>

              <span className="certificate-category">
                {certificate.category}
              </span>

              <h3>{certificate.title}</h3>

              <p>{certificate.organization}</p>

              <div className="certificate-footer">
                <Award size={16} />
                <span>Certificate Completed</span>
              </div>

              {/* VIEW CERTIFICATE BUTTON */}

              <a
                href={certificate.file}
                target="_blank"
                rel="noreferrer"
                className="certificate-view-btn"
              >
                View Certificate
                <ExternalLink size={15} />
              </a>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Education