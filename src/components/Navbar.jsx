import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Menu, X } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`navbar ${scrolled ? 'scrolled glass' : ''}`}
    >
      <div className="container nav-content">
        <a href="/" className="logo">
          <span className="gradient-text font-bold">Portfolio</span>
        </a>
        
        {/* Desktop Links */}
        <div className="nav-links desktop-only">
          <a href="#hero">Home</a>
          <a href="#skills">Skill</a>
          <a href="#projects">Project</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-right desktop-only">
          <div className="social-links">
            <a href="https://github.com/swalih07" target="_blank" rel="noreferrer"><FaGithub size={20} /></a>
            <a href="https://www.linkedin.com/in/swalih-em/" target="_blank" rel="noreferrer"><FaLinkedin size={20} /></a>
            <a href="mailto:swalihem@11gmail.com" target="_blank" rel="noreferrer"><Mail size={20} /></a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mobile-menu glass"
            >
              <div className="mobile-links">
                <a href="#hero" onClick={() => setIsOpen(false)}>Home</a>
                <a href="#skills" onClick={() => setIsOpen(false)}>Skill</a>
                <a href="#projects" onClick={() => setIsOpen(false)}>Project</a>
                <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
              </div>
              <div className="mobile-socials">
                <a href="https://github.com/swalih07" target="_blank" rel="noreferrer"><FaGithub size={24} /></a>
                <a href="https://www.linkedin.com/in/swalih-em/" target="_blank" rel="noreferrer"><FaLinkedin size={24} /></a>
                <a href="mailto:swalihem@11gmail.com"><Mail size={24} /></a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navbar
