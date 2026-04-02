import "./MyProjects.css";
import { Link } from "react-router-dom";
import Krishco from "../assets/Krishco-Engineer-p-Ltd.webp";
import Toolmitra from "../assets/ToolMitra.webp";

const projects = [
  {
    title: "ToolMitra Website",
    desc: "Business website developed with modern UI, responsive layout and performance optimization.",
    live: "https://toolmitra.com",
    image: Toolmitra,
  },
  {
    title: "Krishco Engineers Pvt Ltd",
    desc: "Corporate business website with clean design and professional layout.",
    live: "https://krishco.com",
    image: Krishco,
  },
];

const MyProjects = () => {
  return (
    <section className="projects-section">
      <h3>My Projects</h3>
      <h2>Featured Work</h2>

      <div className="projects-grid">
        {/* MAIN PROJECT CARDS */}
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-img">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">
              <h4>{project.title}</h4>
              <p>{project.desc}</p>

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary"
              >
                View Live
              </a>
            </div>
          </div>
        ))}

        {/* SEE MORE CARD */}
        <div className="project-card see-more-card">
          <h4>More Projects</h4>
          <p>
            Explore all my projects including business websites,
            portfolios and web applications.
          </p>

          <Link to="/projects" className="btn secondary">
            See More →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MyProjects;
