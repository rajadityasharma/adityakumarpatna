import "./MyServices.css";
import {
  FaLaptopCode,
  FaPalette,
  FaMobileAlt,
  FaReact,
  FaServer,
  FaIdBadge,
} from "react-icons/fa";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Web Application Development",
    desc: "Building scalable web applications using Django, React and REST APIs.",
  },
  {
    icon: <FaPalette />,
    title: "UI / UX Design",
    desc: "Creative UI/UX design using Figma and Canva with user-focused layouts.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Web Design",
    desc: "Pixel-perfect responsive websites for all screen sizes and devices.",
  },
  {
    icon: <FaReact />,
    title: "Front-End Development",
    desc: "Modern front-end development using React with animations and clean UI.",
  },
  {
    icon: <FaServer />,
    title: "Back-End Development",
    desc: "Secure and efficient backend solutions using Django and APIs.",
  },
  {
    icon: <FaIdBadge />,
    title: "Portfolio & Branding",
    desc: "Personal portfolios and brand identity websites with premium design.",
  },
];

const MyServices = () => {
  return (
    <section className="services-section" id="services">
      <h2>What I Offer</h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h4>{service.title}</h4>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MyServices;