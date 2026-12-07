import { motion } from 'framer-motion'
import { GraduationCap, Code2, Cloud, Rocket } from 'lucide-react'

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap />,
      title: 'Education',
      description: 'B.Tech Information Technology',
    },
    {
      icon: <Code2 />,
      title: 'Development',
      description: 'Python & Software Development',
    },
    {
      icon: <Cloud />,
      title: 'Cloud Computing',
      description: 'AWS & Serverless Technologies',
    },
    {
      icon: <Rocket />,
      title: 'Goal',
      description: 'Building Real-World Solutions',
    },
  ]

  return (
    <section className="about section-padding" id="about">

      <div className="section-heading">
        <span>GET TO KNOW ME</span>
        <h2>About <span className="gradient-text">Me</span></h2>
        <p>A little introduction about my journey and interests.</p>
      </div>

      <div className="about-container">

        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3>
            Passionate about technology,
            <span className="gradient-text"> driven by curiosity.</span>
          </h3>

          <p>
            I'm Narenkarthik S, a third-year B.Tech Information
            Technology student at Vel Tech Multi Tech Dr.
            Rangarajan Dr. Sakunthala Engineering College.
          </p>

          <p>
            I'm interested in software development, Python
            programming, and cloud computing. I enjoy exploring
            new technologies and developing practical solutions
            to real-world problems.
          </p>

          <p>
            Through my internship experiences and technical
            projects, I've gained exposure to cloud technologies,
            programming, and application development.
          </p>

          <p>
            My goal is to continuously improve my technical
            knowledge and become a skilled software developer
            capable of building scalable and meaningful solutions.
          </p>

        </motion.div>

        <div className="about-highlights">

          {highlights.map((item, index) => (
            <motion.div
              className="highlight-card"
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="highlight-icon">
                {item.icon}
              </div>

              <div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default About