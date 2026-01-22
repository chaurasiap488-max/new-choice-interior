import React from "react";
import "./Projects.css";

import p1 from "../../assets/project1.jpg";
import p2 from "../../assets/project2.jpg";
import p3 from "../../assets/project3.jpg";
import p4 from "../../assets/project4.jpg";
import p5 from "../../assets/project5.jpg";
import p6 from "../../assets/project6.jpg";
import p7 from "../../assets/project7.jpg";

const projectData = [
  { img: p1, title: "Living Room", desc: "Modern Luxury Design" },
  { img: p2, title: "Modular Kitchen", desc: "Elegant & Functional" },
  { img: p3, title: "Bedroom", desc: "Comfort & Style" },
  { img: p4, title: "Office Interior", desc: "Professional Look" },
  { img: p5, title: "Wardrobe Design", desc: "Smart Storage" },
  { img: p6, title: "False Ceiling", desc: "Premium Finish" },
  { img: p7, title: "Bathroom Interior", desc: "Modern & Clean" }
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2>Our Projects</h2>

      <div className="projects-container">
        {projectData.map((item, index) => (
          <div className="project-card" key={index}>
            <img src={item.img} alt={item.title} />
            <div className="overlay">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
