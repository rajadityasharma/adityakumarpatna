import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/Aditya-Logo.webp";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">

          {/* Logo */}
          <NavLink to="/" className="logo">
            <img src={logo} alt="Aditya Kumar" />
          </NavLink>

          {/* Desktop Menu */}
          <ul className="nav-links">
            <li>
              <NavLink to="/" end>Home</NavLink>
            </li>
            <li>
              <NavLink to="/about">About & Skills</NavLink>
            </li>
            <li>
              <NavLink to="/projects">Projects & Services</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>

          {/* Burger */}
          <div className="burger" onClick={() => setOpen(true)}>
            ☰
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${open ? "active" : ""}`}>
        <div className="close" onClick={() => setOpen(false)}>✖</div>

        <NavLink to="/" end onClick={() => setOpen(false)}>
          Home
        </NavLink>

        <NavLink to="/about" onClick={() => setOpen(false)}>
          About & Services
        </NavLink>

        <NavLink to="/projects" onClick={() => setOpen(false)}>
          Projects & Skills
        </NavLink>

        <NavLink to="/contact" onClick={() => setOpen(false)}>
          Contact
        </NavLink>
      </div>
    </>
  );
};

export default Navbar;
