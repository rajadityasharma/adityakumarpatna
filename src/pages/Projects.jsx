import HeroSection from "../components/HeroSection";
import MyAllProjects from "../components/MyAllProjects";
import MyServices from "../components/MyServices";

const Projects = () => {
  return (
    <main>
      
      {/* PAGE HEADER */}
      <section>
        <HeroSection
            title="My Projects & Services"
            subtitle="A showcase of my work, creativity and technical expertise."
        />
      </section>

      {/* PROJECTS LIST */}
      <MyAllProjects />
      <MyServices />

    </main>
  );
};

export default Projects;
