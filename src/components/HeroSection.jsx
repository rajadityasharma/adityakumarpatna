import "./HeroSection.css";

const HeroSection = ({ title, subtitle }) => {
  return (
    <section className="page-hero">
      <div className="page-hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      {/* Decorative shapes */}
      <span className="hero-shape one"></span>
      <span className="hero-shape two"></span>
      <span className="hero-shape three"></span>
    </section>
  );
};

export default HeroSection;
