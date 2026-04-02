import { useState } from "react";
import "./SendMessage.css";
import { FaWhatsapp, FaPaperPlane, FaUser, FaEnvelope, FaTag } from "react-icons/fa";

const SendMessage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name || !form.email || !form.subject || !form.message) {
      setError("Please fill all fields");
      return false;
    }

    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address");
      return false;
    }

    setError("");
    return true;
  };

  const sendWhatsApp = () => {
    if (!validateForm()) return;

    const phoneNumber = "7488584509";

    const text = `👋 Hello, I have a new enquiry:%0A
Name: ${form.name}%0A
Email: ${form.email}%0A
Subject: ${form.subject}%0A
Message: ${form.message}`;

    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-wrapper">
        <h2>Let’s Work Together</h2>
        <p className="contact-subtitle">
          Have a project in mind? Send me a message and let's build something amazing.
        </p>

        <div className="contact-card">
          <div className="input-row">
            <div className="input-group">
              <FaUser />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaEnvelope />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="input-group">
            <FaTag />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            placeholder="Write your message..."
            rows="5"
            value={form.message}
            onChange={handleChange}
          ></textarea>

          {error && <p className="error">{error}</p>}

          <button className="send-btn" onClick={sendWhatsApp}>
            <FaPaperPlane /> Send Message
          </button>
        </div>
      </div>
    </section>
  );
};

export default SendMessage;