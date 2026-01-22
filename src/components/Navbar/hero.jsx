import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <h1>Designing Homes That Inspire</h1>
        <p>Premium Interior Design Solutions for Modern Living</p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-outline">Free Consultation</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;



