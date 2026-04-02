import Hero from "../components/Hero";
import Journey from "../components/Journey";
import AboutSection from "../components/AboutSection";
import MyProjects from "../components/MyProjects";
import SendMessage from "../components/SendMessage";
import ContactCards from "../components/ContactCards";

const Home = () => {
  return (
    <>

      <main>
        <Hero />
        <Journey />
        <AboutSection />
        <MyProjects />
        <SendMessage />
        <ContactCards />
      </main>

      
    </>
  );
};

export default Home;
