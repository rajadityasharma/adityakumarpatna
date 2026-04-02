import "./Footer.css";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaFacebookF } from "react-icons/fa";
import logo from "../assets/Aditya-Logo.webp";
import { FaFacebook } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">

        {/* BRAND */}
        <div className="footer-brand">

          <div className="brand-header">
            <img src={logo} alt="Aditya Logo" className="footer-logo" />
            <h2>Aditya<span>Kumar</span></h2>
          </div>

          <p>
            Full Stack Developer specializing in Django and React, crafting modern, scalable and high-performance web applications with seamless frontend experiences and powerful backend architecture.
          </p>

        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* SOCIAL */}
        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
            <a href="https://github.com/rajadityasharma/" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/aditya-kumar-7488584509-aditya/" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://www.instagram.com/raj_aditya_sharma_/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/917488584509"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
            </a>
            <a href="https://www.facebook.com/adityakumar.sharma.211?mibextid=ZbWKwL" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Aditya Kumar. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
