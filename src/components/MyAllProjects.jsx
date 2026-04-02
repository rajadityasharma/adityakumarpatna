import "./MyAllProjects.css";
import Toolmitra from "../assets/ToolMitra.webp";
import Krishco from "../assets/Krishco-Engineer-p-Ltd.webp";
import RaysRenewal from "../assets/Rays-Renewal-Solar-Energy-p-ltd.webp";

const projects = [
  {
    title: "ToolMitra Platform",
    desc: "An all-in-one web application featuring various tools for image and PDF processing, built with Django backend and JavaScript frontend.",
    tech: "Django • CSS • UI/UX • Python • JS",
    live: "https://github.com/rajadityasharma/multitool",
    image: Toolmitra,
  },
  {
    title: "Krishco Engineers Pvt Ltd",
    desc: "A professional corporate website built with modern web technologies for an industrial client, featuring responsive design and optimized performance.",
    tech: "Django • Web Design • Branding • JS",
    live: "https://krishco.com",
    image: Krishco,
  },
  {
    title: "Rays Renewal Solar ",
    desc: "A clean, modern portfolio website for a solar energy company with responsive design and intuitive navigation to showcase their services.",
    tech: "React • Web Design • Branding • JS",
    live: "https://https://www.raysrenewalsolar.com/",
    image: RaysRenewal,
  },
  // 👉 aur projects yahi add karte jao
];

const MyAllProjects = () => {
  return (
    <section className="all-projects-section">
      <h2>All Projects</h2>

      <div className="all-projects-wrapper">
        {projects.map((project, index) => (
          <div
            className={`all-project-row ${
              index % 2 === 0 ? "normal" : "reverse"
            }`}
            key={index}
          >
            {/* TEXT */}
            <div className="project-text">
              <h4>{project.title}</h4>
              <p>{project.desc}</p>
              <span>{project.tech}</span>

              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="project-btn"
              >
                View Live
              </a>
            </div>

            {/* IMAGE */}
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MyAllProjects;
