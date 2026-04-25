import { motion } from 'framer-motion'
import { ArrowRight, MousePointer2, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="badge glass"
          >
            Available for new opportunities
          </motion.div>
          
          <h1 className="hero-title">
            Hi, I'm <br />
            <span className="gradient-text">Muhammed Swalih E.M</span>
          </h1>
          
          <h2 className="hero-subtitle">FullStack Developer</h2>
          
          <p className="hero-description">
            I am a Bachelor of Science in Information Technology (BSc IT) graduate with a strong interest in technology and software development. 
            I have developed a solid foundation in programming, web development, and problem-solving through my academic studies.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary glass">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-image-container"
        >
          <div className="image-wrapper glass">
            <img 
              src="/profile.jpg"
              alt="Muhammed Swalih EM" 
              className="profile-img"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/400x500?text=Upload+Profile+Image"
              }}
            />
          </div>
        </motion.div>
      </div>

      <div className="container summary-section">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="summary-card glass"
        >
          <h3>About Me</h3>
          <p>
            As part of my portfolio, I have completed projects that demonstrate my practical skills and ability to apply theoretical knowledge to real-world scenarios. 
            One of my key projects includes <strong>"BIGGERMAX"</strong>, where I worked on localized footwear store. 
            Through this project, I gained hands-on experience in <strong>HTML, CSS, JS, REACT, REDUX, C#, DOTNET CORE, MS SQL, and ENTITY FRAMEWORK</strong>, 
            improved my understanding of system design, and strengthened my ability to develop efficient solutions.
          </p>
          <p>
            I am passionate about continuous learning and aim to build innovative and impactful applications. 
            I am now seeking opportunities to apply my skills in a professional environment and further grow as an IT professional.
          </p>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="scroll-indicator"
      >
        <MousePointer2 size={32} strokeWidth={1} />
      </motion.div>
    </section>
  )
}

export default Hero
