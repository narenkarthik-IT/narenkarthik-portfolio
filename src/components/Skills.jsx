import { motion } from 'framer-motion'
import {
  Code2,
  Cloud,
  Globe,
  Database,
  Wrench
} from 'lucide-react'

const skillCategories = [
  {
    icon: <Code2 />,
    title: 'Programming Languages',
    skills: ['Python', 'Java', 'JavaScript'],
  },
  {
    icon: <Cloud />,
    title: 'Cloud Technologies',
    skills: ['AWS', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'S3'],
  },
  {
    icon: <Globe />,
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'React.js', 'Vite'],
  },
  {
    icon: <Database />,
    title: 'Databases',
    skills: ['SQL', 'DynamoDB'],
  },
  {
    icon: <Wrench />,
    title: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'AWS Console'],
  },
]

const Skills = () => {
  return (
    <section className="skills section-padding" id="skills">

      <div className="section-heading">
        <span>MY TECHNICAL EXPERTISE</span>

        <h2>
          Skills & <span className="gradient-text">Technologies</span>
        </h2>

        <p>Technologies I use and continue to explore.</p>
      </div>

      <div className="skills-grid">

        {skillCategories.map((category, index) => (

          <motion.div
            className="skill-card"
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >

            <div className="skill-card-heading">

              <div className="skill-icon">
                {category.icon}
              </div>

              <h3>{category.title}</h3>

            </div>

            <div className="skill-tags">

              {category.skills.map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  )
}

export default Skills