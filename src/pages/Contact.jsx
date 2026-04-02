import HeroSection from "../components/HeroSection";
import ContactCards from "../components/ContactCards";
import SendMessage from "../components/SendMessage";

const Contact = () => {
  return (
    <main>

      {/* HERO */}
      <section>
        <HeroSection
            title="Contact Me"
            subtitle="Have a project idea? Let’s connect and build something great."
        />
      </section>

      {/* CONTACT CARDS */}
      <ContactCards />

      {/* CONTACT FORM */}
      <SendMessage />

    </main>
  );
};

export default Contact;
