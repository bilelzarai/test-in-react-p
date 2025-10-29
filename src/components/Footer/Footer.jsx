import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>TaskManager</h4>
          <p>Modern project and task management solution</p>
          <div className="social-links">
            <a href="#" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="#" aria-label="Twitter">
              <Twitter size={18} />
            </a>
            <a href="#" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h5>Product</h5>
          <Link to="/projects">Projects</Link>
          <Link to="/tasks">Tasks</Link>
          <Link to="/team">Team</Link>
          <Link to="/calendar">Calendar</Link>
        </div>

        <div className="footer-section">
          <h5>Company</h5>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Careers</a>
          <a href="#">Blog</a>
        </div>

        <div className="footer-section">
          <h5>Support</h5>
          <a href="#">Help Center</a>
          <a href="#">Documentation</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} TaskManager. All rights reserved.</p>
        <p>Built with React, PrimeFlex & ❤️</p>
      </div>
    </footer>
  );
};

export default Footer;
