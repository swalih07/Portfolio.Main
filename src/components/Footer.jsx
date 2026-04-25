import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa6'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
          <div className="social-links">
            <a href="https://github.com/swalih07" target="_blank" rel="noreferrer"><FaGithub size={20} /></a>
            <a href="https://www.linkedin.com/in/swalih-em/" target="_blank" rel="noreferrer"><FaLinkedin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
