import "./ContactCards.css";
import { FaWhatsapp, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const ContactCards = () => {
  return (
    <section className="contact-cards-section">
      <h2>Get In Touch</h2>

      <div className="contact-cards">

        {/* WHATSAPP */}
        <a
          href="https://wa.me/7488584509"
          target="_blank"
          rel="noreferrer"
          className="contact-card whatsapp"
        >
          <div className="icon">
            <FaWhatsapp />
          </div>
          <h4>WhatsApp</h4>
          <p>7488584509</p>
        </a>

        {/* EMAIL */}
        <a
          href="mailto:adityasharmamama@email.com"
          className="contact-card email"
        >
          <div className="icon">
            <FaEnvelope />
          </div>
          <h4>Email</h4>
          <p>adityasharmamama@email.com</p>
        </a>

        {/* CALL */}
        <a
          href="tel:+917488584509"
          className="contact-card call"
        >
          <div className="icon">
            <FaPhoneAlt />
          </div>
          <h4>Call</h4>
          <p>7488584509</p>
        </a>

      </div>
    </section>
  );
};

export default ContactCards;
