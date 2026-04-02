import "./Journey.css";
import { FaProjectDiagram, FaSmile, FaBriefcase } from "react-icons/fa";

const Journey = () => {
  return (
    <section className="journey-section" id="journey">
      <h3>My Journey</h3>
      <h2>Professional Overview As an Web Dev.</h2>

      <div className="journey-cards">

        {/* CARD 1 */}
        <div className="journey-card">
          <div className="journey-icon">
            <FaProjectDiagram />
          </div>
          <h4>Projects Completed</h4>
          <p>3+ Successful projects delivered with modern UI & clean code.</p>
        </div>

        {/* CARD 2 */}
        <div className="journey-card">
          <div className="journey-icon">
            <FaSmile />
          </div>
          <h4>Happy Clients</h4>
          <p>20+ satisfied clients across different domains and industries.</p>
        </div>

        {/* CARD 3 */}
        <div className="journey-card">
          <div className="journey-icon">
            <FaBriefcase />
          </div>
          <h4>Experience</h4>
          <p>2+ years of experience in frontend & Django development.</p>
        </div>

      </div>
    </section>
  );
};

export default Journey;
