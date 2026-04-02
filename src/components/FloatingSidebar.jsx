import "./FloatingSidebar.css";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

const FloatingSidebar = () => {
  return (
    <div className="floating-sidebar">
      
      {/* WhatsApp */}
      <a
        href="https://wa.me/917488584509"
        target="_blank"
        rel="noreferrer"
        className="side-icon whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>

      {/* Call */}
      <a
        href="tel:+917488584509"
        className="side-icon call"
        aria-label="Call Now"
      >
        <FaPhoneAlt />
      </a>

    </div>
  );
};

export default FloatingSidebar;
