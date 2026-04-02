import HeroSection from "../components/HeroSection";
// Components (abhi ya baad me add kar sakte ho)
import AboutSection from "../components/AboutSection";
import HRSkills from "../components/HRSkills";
import Skills from "../components/Skills";
// import Testimonials from "../components/Testimonials";

const About = () => {
  return (
    <main>

      {/* Page Header */}
      <section>
        <HeroSection
        title="About Me & My Skills"
        subtitle="Get to know more about my journey, skills and experience."
      />
      </section>

      {/* AboutSection Section */}
      <AboutSection />
      <HRSkills />
      <Skills />

    </main>
  );
};

export default About;
