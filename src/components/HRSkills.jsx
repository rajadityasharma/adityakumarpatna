import "./HRSkills.css";
import { FaUsers, FaFileAlt, FaMoneyCheckAlt, FaChartLine } from "react-icons/fa";

const skills = [
  { name: "Attendance Management", level: 90 },
  { name: "Employee Records", level: 85 },
  { name: "ESIC & UAN", level: 80 },
  { name: "Payroll Support", level: 75 },
  { name: "HR Documentation", level: 88 },
  { name: "Reporting", level: 82 },
];

function HRSkills() {
  return (
    <section className="hr-pro">
      <h2 className="title">HR Operations Support Expertise</h2>
      <p className="subtitle">Managing operations with accuracy & consistency</p>

      <div className="container">

        {/* GRAPH */}
        <div className="graph">
          {skills.map((skill, i) => (
            <div className="bar-box" key={i}>
              <div className="label">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* CARDS */}
        <div className="cards">
          <div className="card">
            <FaUsers />
            <h4>Employee Handling</h4>
          </div>

          <div className="card">
            <FaFileAlt />
            <h4>Documentation</h4>
          </div>

          <div className="card">
            <FaMoneyCheckAlt />
            <h4>Payroll</h4>
          </div>

          <div className="card">
            <FaChartLine />
            <h4>Reporting</h4>
          </div>
        </div>

      </div>
    </section>
  );
}

export default HRSkills;