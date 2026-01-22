import React from 'react'
import "./About.css";
import aboutImg from "../../assets/about.jpg";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-text">
          <h2>About New Choice Interior</h2>
          <p>
            New Choice Interior is a professional interior design company
            delivering modern, luxury and functional interior solutions for
            homes, offices and commercial spaces.
          </p>
          <p>
            With years of experience, our expert designers focus on quality,
            creativity and client satisfaction to transform your space into
            something extraordinary.
          </p>

          <ul>
            <li>✔ Customized Interior Solutions</li>
            <li>✔ Premium Material & Finish</li>
            <li>✔ On-time Project Delivery</li>
            <li>✔ Affordable Pricing</li>
          </ul>
        </div>

        <div className="about-image">
          <img src={aboutImg} alt="About Interior" />
        </div>
      </div>
    </section>
  );
};

export default About;
