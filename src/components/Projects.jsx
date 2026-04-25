import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

const projects = [
  {
    title: "BIGGERMAX",
    description: "A comprehensive e-commerce platform for a footwear store with a focus on seamless user experience and robust backend management.",
    tags: ["React", "Redux", ".NET Core", "MSSQL", "EF Core"],
    link: "#",
    github: "#"
  },
  {
    title: "Portfolio Website",
    description: "A modern, responsive portfolio designed to showcase software development skills and professional experience.",
    tags: ["React", "Vite", "Framer Motion", "Lucide"],
    link: "#",
    github: "#"
  }
]

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="section-title"
        >
          Featured Projects
        </motion.h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="project-card"
            >
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.link} target="_blank" rel="noopener noreferrer"><ExternalLink size={20} /></a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer"><FaGithub size={20} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
