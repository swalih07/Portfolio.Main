import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaDatabase } from 'react-icons/fa'
import { SiRedux, SiDotnet } from 'react-icons/si'
import { TbBrandCSharp, TbSql } from 'react-icons/tb'

const skills = [
  { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26' },
  { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6' },
  { name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E' },
  { name: 'React', icon: <FaReact />, color: '#61DAFB' },
  { name: 'Redux', icon: <SiRedux />, color: '#764ABC' },
  { name: 'C#', icon: <TbBrandCSharp />, color: '#239120' },
  { name: '.NET Core', icon: <SiDotnet />, color: '#512BD4' },
  { name: 'MS SQL', icon: <TbSql />, color: '#CC2927' },
  { name: 'Entity Framework', icon: <SiDotnet />, color: '#512BD4' },
  { name: 'ADO.NET', icon: <FaDatabase />, color: '#0078D4' },
]

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
          <p className="section-subtitle">Proficiency in modern technologies and frameworks.</p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          viewport={{ once: true }}
          className="skills-grid-mini"
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.5 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: { type: "spring", stiffness: 100, damping: 10 }
                }
              }}
              whileHover={{ 
                scale: 1.15,
                rotateY: 15,
                z: 50,
                transition: { duration: 0.4 }
              }}
              className="skill-card-mini glass"
              style={{ perspective: "1000px" }}
            >
              <motion.div 
                animate={{ 
                  y: [0, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  delay: index * 0.1,
                  ease: "easeInOut"
                }}
                className="skill-icon-mini" 
                style={{ color: skill.color }}
              >
                {skill.icon}
              </motion.div>
              <h3 className="skill-name-mini">{skill.name}</h3>
              <div className="skill-glow" style={{ background: skill.color }}></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
