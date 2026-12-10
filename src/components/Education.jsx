import { motion } from 'framer-motion'

import {
  GraduationCap,
  Award,
  Cloud,
  Mic,
  Code2,
  ExternalLink
} from 'lucide-react'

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
    <>
      {/* EDUCATION SECTION */}
      <section
        className="education-section section-padding"
        id="education"
      >
        <div className="section-heading">
          <span data-agent-target>
            MY ACADEMIC BACKGROUND
          </span>

          <h2 data-agent-target>
            Education & <span className="gradient-text">Certifications</span>
          </h2>

          <p data-agent-target>
            Building knowledge through education and continuous learning.
          </p>
        </div>

        <div className="education-container">
          <h3 className="education-subtitle" data-agent-target>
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
              <span className="education-status" data-agent-target>
                CURRENTLY PURSUING
              </span>

              <h3 data-agent-target>
                Bachelor of Technology
              </h3>

              <h4 data-agent-target>
                Information Technology
              </h4>

              <p data-agent-target>
                Vel Tech Multi Tech Dr. Rangarajan Dr. Sakunthala
                Engineering College
              </p>

              <div className="education-duration" data-agent-target>
                2024 – 2028
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION — INDEPENDENT ANIMATION */}
      <section
        className="education-section section-padding"
        id="certifications"
      >
        <div className="certifications-container">

          <div className="section-heading">
            <span data-agent-target>
              CONTINUOUS LEARNING
            </span>

            <h2 data-agent-target>
              My <span className="gradient-text">Certifications</span>
            </h2>

            <p data-agent-target>
              Skills and knowledge developed through professional learning.
            </p>
          </div>

          <h3 className="education-subtitle" data-agent-target>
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
                  delay: index * 0.08
                }}
              >
                <div className="certificate-icon">
                  {certificate.icon}
                </div>

                <span className="certificate-category" data-agent-target>
                  {certificate.category}
                </span>

                <h3 data-agent-target>
                  {certificate.title}
                </h3>

                <p data-agent-target>
                  {certificate.organization}
                </p>

                <div className="certificate-footer">
                  <Award size={16} />

                  <span data-agent-target>
                    Certificate Completed
                  </span>
                </div>

                <a
                  href={certificate.file}
                  target="_blank"
                  rel="noreferrer"
                  className="certificate-view-btn"
                  data-agent-target
                >
                  View Certificate
                  <ExternalLink size={15} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Education