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
          <h3>Business Registration</h3>
          <ul>
          <li><strong>GSTIN Number:</strong> 09AFTPC9884J1ZH</li>
          <li><strong>UDYAM Registration:</strong> UDYAM-UP-29-0069667</li>
          <li><strong>Deployed by Preeti chaursia & Tanisha pradhan & Namrata singh</strong> </li>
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
