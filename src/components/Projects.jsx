import { motion } from 'framer-motion'

import {
  ExternalLink,
  ArrowUpRight,
  Cloud
} from 'lucide-react'

import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    number: '01',
    category: 'CLOUD COMPUTING / FULL STACK',

    title: 'Serverless Student Task Manager',

    description:
      'A serverless task management application built using AWS services. It provides secure user authentication, task management, and a scalable cloud-based architecture.',

    features: [
      'Secure authentication using Amazon Cognito',
      'Serverless backend using AWS Lambda',
      'RESTful APIs using API Gateway',
      'Task storage using DynamoDB',
      'Frontend hosting through CloudFront'
    ],

    technologies: [
      'AWS Lambda',
      'API Gateway',
      'DynamoDB',
      'Amazon Cognito',
      'Amazon S3',
      'CloudFront',
      'Python',
      'React'
    ],

    icon: <Cloud size={30} />,

    github: 'https://github.com/narenkarthik-IT/serverless-task-manager',

    report: '/documents/serverless-project-report.pdf',

    color: 'purple'
  }
]

const Projects = () => {
  return (
    <section className="projects section-padding" id="projects">

      <div className="section-heading">

        <span>MY RECENT WORK</span>

        <h2>
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <p>
          Turning ideas into practical technology solutions.
        </p>

      </div>

      <div className="projects-container">

        {projects.map((project, index) => (

          <motion.article
            className={`project-card ${project.color}`}
            key={project.number}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >

            <div className="project-top">

              <span className="project-number">
                {project.number}
              </span>

              <span className="project-category">
                {project.category}
              </span>

              <div className="project-icon">
                {project.icon}
              </div>

            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <h4>KEY FEATURES</h4>

              <ul className="project-features">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <h4>TECHNOLOGIES USED</h4>

              <div className="project-tech">

                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}

              </div>

              <div className="project-actions">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link primary-project-link"
                >
                  <FaGithub size={17} />
                  GitHub Repository
                  <ExternalLink size={15} />
                </a>

                <a
                  href={project.report}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View Project Report
                  <ExternalLink size={15} />
                </a>

              </div>

            </div>

            <div className="project-card-footer">

              <span>PROJECT / {project.number}</span>

              <ArrowUpRight size={19} />

            </div>

          </motion.article>

        ))}

      </div>

    </section>
  )
}

export default Projects