import { useEffect, useRef, useState } from "react";
import "./Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaBootstrap,
  FaDatabase,
} from "react-icons/fa";
import { SiDjango, SiJquery, SiCanva, SiC } from "react-icons/si";

const skills = [
  { name: "HTML5", percent: 90, icon: <FaHtml5 />, color: "#e34c26" },
  { name: "CSS3", percent: 85, icon: <FaCss3Alt />, color: "#264de4" },
  { name: "JavaScript", percent: 58, icon: <FaJs />, color: "#f0db4f" },
  { name: "React.js", percent: 44, icon: <FaReact />, color: "#61dbfb" },
  { name: "Python", percent: 55, icon: <FaPython />, color: "#3776ab" },
  { name: "Bootstrap", percent: 90, icon: <FaBootstrap />, color: "#7952b3" },
  { name: "Django", percent: 51, icon: <SiDjango />, color: "#0c4b33" },
  { name: "jQuery", percent: 48, icon: <SiJquery />, color: "#0769ad" },
  { name: "MySQL", percent: 59, icon: <FaDatabase />, color: "#00758f" },
  { name: "Canva", percent: 91, icon: <SiCanva />, color: "#00c4cc" },
  { name: "C Language", percent: 50, icon: <SiC />, color: "#00599c" },
];

export default function Skills() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) obs.observe(ref.current);
  }, []);

  return (
    <section className="skills-section" ref={ref}>
      <h2 className="skills-title">My Skills</h2>
      <p className="skills-subtitle">Technologies & Tools I Work With</p>

      <div className="skills-grid">
        {skills.map((s, i) => (
          <div
            className={`skill-card ${show ? "show" : ""}`}
            style={{ "--clr": s.color, transitionDelay: `${i * 0.08}s` }}
            key={i}
          >
            <div className="icon-wrap">{s.icon}</div>

            <div className="progress-circle">
              <svg>
                <circle cx="50" cy="50" r="45" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  style={{
                    strokeDashoffset: show
                      ? 283 - (283 * s.percent) / 100
                      : 283,
                  }}
                />
              </svg>
              <span>{s.percent}%</span>
            </div>

            <h4 className="skill-name">{s.name}</h4>
            <p className="skill-level">{s.percent}% Proficiency</p>
          </div>
        ))}
      </div>
    </section>
  );
}
