import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content fade-up">
        <h1 className="fade-up delay-1">
          Transform Your Space with Modern Interior Design
        </h1>

        <p className="fade-up delay-2">
          We create beautiful, functional, and premium interiors for homes and
          businesses.
        </p>

        <div className="hero-buttons fade-up delay-3">
          <button 
            className="primary-btn"
            onClick={() =>
              document.getElementById("services").scrollIntoView({ behavior: "smooth" })
            }
          >
            Get Started
          </button>

          <button 
            className="secondary-btn"
            onClick={() =>
              document.getElementById("projects").scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;



