import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.jpeg";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <img src={logo} alt="logo" className="logo" />

        <ul className="desktop-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className="hamburger" onClick={() => setOpen(true)}>☰</div>
      </nav>

      <div className={`side-menu ${open ? "open" : ""}`}>
        <span className="close" onClick={() => setOpen(false)}>✕</span>
        <a onClick={() => setOpen(false)} href="#home">Home</a>
        <a onClick={() => setOpen(false)} href="#about">About</a>
        <a onClick={() => setOpen(false)} href="#services">Services</a>
        <a onClick={() => setOpen(false)} href="#projects">Projects</a>
        <a onClick={() => setOpen(false)} href="#contact">Contact</a>
      </div>
    </>
  );
};

export default Navbar;


