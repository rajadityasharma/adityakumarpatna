import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import FloatingSidebar from "./components/FloatingSidebar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./routes/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import PageTop from "./components/PageTop";
import AIChatbox from "./components/AIChatbox";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <FloatingSidebar />
        <PageTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <AIChatbox />
      <Footer />
      <ScrollToTop />
    </BrowserRouter>
  );
}

export default App;
