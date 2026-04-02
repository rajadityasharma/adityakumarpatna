import "./Hero.css";
import profile from "../assets/Aditya-Kumar.webp";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* LEFT : 3D IMAGE */}
      <div className="hero-left">
        <div className="scene">
          <div className="layer glow"></div>
          <div className="layer card">
            <img src={profile} alt="Aditya Kumar" />
          </div>
        </div>
      </div>

      {/* RIGHT : CONTENT */}
      <div className="hero-right">
        <h1>
          Hi, I’m <span>Aditya Kumar</span>
        </h1>

        <h2>Hi, I’m Aditya — an HR Assistant Executive & Web Developer.</h2>

        <p>
I am an HR Assistant Executive managing daily HR operations with accuracy and consistency. Alongside, I work as a Full Stack Developer (Django & React), creating modern web applications and solutions that enhance business efficiency.        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="btn primary">
            View Projects
          </Link>

          <Link to="/contact" className="btn secondary">
            Contact Me
          </Link>
          
        </div>

      </div>
      {/* Background Bubbles */}
        <div className="bubbles">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
        </div>


    </section>
  );
};

export default Hero;
