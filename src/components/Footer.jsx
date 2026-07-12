import { FiInstagram, FiTwitter, FiYoutube } from "react-icons/fi";

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-inner">
        <div className="logo" style={{ color: "var(--cream)" }}>
          <svg width="30" height="30" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 6H30L26 30C25.6 32.4 23.6 34 21.2 34H18.8C16.4 34 14.4 32.4 14 30L10 6Z" fill="#C6F135" />
            <path d="M8 6H32" stroke="#FBF6EC" strokeWidth="3" strokeLinecap="round" />
          </svg>
          PULP
        </div>
        <ul className="footer-links">
          <li><a href="#menu">Menu</a></li>
          <li><a href="#how">Process</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="footer-socials">
          <a href="#" aria-label="Instagram"><FiInstagram /></a>
          <a href="#" aria-label="Twitter"><FiTwitter /></a>
          <a href="#" aria-label="YouTube"><FiYoutube /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} PULP Smoothie Bar. All rights reserved.</span>
        <span>Built with the MERN stack 🥤</span>
      </div>
    </div>
  </footer>
);

export default Footer;
