import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // 🔥 Scroll detect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
  }, []);

  // 🔥 Active link
  const handleClick = (id) => {
    setActive(id);
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className={scrolled ? "navbar scrolled" : "navbar"}>
      <div className="nav-container">

        <div className="logo">New Choice Interior</div>

        <ul className={open ? "nav-links active" : "nav-links"}>
          <li 
            className={active === "home" ? "active-link" : ""}
            onClick={() => handleClick("home")}
          >
            Home
          </li>

          <li 
            className={active === "services" ? "active-link" : ""}
            onClick={() => handleClick("services")}
          >
            Services
          </li>

          <li 
            className={active === "projects" ? "active-link" : ""}
            onClick={() => handleClick("projects")}
          >
            Projects
          </li>

          <li 
            className={active === "contact" ? "active-link" : ""}
            onClick={() => handleClick("contact")}
          >
            Contact
          </li>

          <button className="nav-btn" onClick={() => handleClick("contact")}>
            Get Quote
          </button>
        </ul>

        <div className="menu-icon" onClick={() => setOpen(!open)}>
          ☰
        </div>

      </div>
    </nav>
  );
};

export default Navbar;