import "./AboutSection.css";
import profile from "../assets/Aditya-Kumar-Image.webp";
import cv from "../assets/Aditya's-Resume.pdf"; // apna CV yaha rakho

const AboutSection = () => {
  // DOB (YYYY, MM-1, DD)  ← month 0 se start hota hai
  const dob = new Date(2005, 8, 2); // example: 15 May 2000

  const calculateAge = () => {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <section className="about-section" id="about">

      {/* LEFT CONTENT */}
      <div className="about-left">
        <h3>About Me</h3>
        <h2>Aditya Kumar</h2>

        <p>
I am working as an HR Assistant Executive in a healthcare solutions company, where I handle day-to-day HR operations and support organizational processes.
<br/>My responsibilities include maintaining employee attendance, managing daily records, assisting with ESIC registration, UAN activation, and supporting payroll-related activities. I also handle administrative tasks such as consumption tracking and internal record management.
<br/>Alongside my HR role, I am a Web Developer who enjoys building user-friendly applications and solving real-world problems through technology.
<br/>I focus on accuracy, consistency, and improving work efficiency — whether in HR operations or development. </p>

        {/* DETAILS LIST */}
        <div className="about-details">
          <div><strong>Date of Birth:</strong> 2 Aug 2005</div>
          <div><strong>Age:</strong> {calculateAge()} Years</div>
          <div><strong>City:</strong> Jaipur, Rajasthan</div>
          <div><strong>Freelance:</strong> Available</div>
          <div><strong>Phone:</strong> +91 7488584509</div>
          <div><strong>Email:</strong> adityasharmamama@gmail.com</div>
        </div>

        {/* CV BUTTON */}
        <a href={cv} download className="btn primary">
          Download CV
        </a>
      </div>

      {/* RIGHT IMAGE */}
      <div className="about-right">
        <div className="image-wrap">
          <img src={profile} alt="Aditya Kumar" />
        </div>
      </div>

    </section>
  );
};

export default AboutSection;
