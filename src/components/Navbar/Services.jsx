import React, { useState } from "react";
import "./Services.css";
import { FaHome, FaBed, FaCouch, FaBuilding } from "react-icons/fa";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

// HOME
import home1 from "../../assets/home1.jpg";
import home2 from "../../assets/home2.jpg";
import home3 from "../../assets/home3.jpg";
import home4 from "../../assets/home4.jpg";
import home5 from "../../assets/home5.jpg";
import home6 from "../../assets/home6.jpg";
import home7 from "../../assets/home7.jpg";
import home8 from "../../assets/home8.jpg";
import home9 from "../../assets/home9.jpg";
import home10 from "../../assets/home10.jpg";
import home11 from "../../assets/home11.jpg";
import home12 from "../../assets/home12.jpg";
import home13 from "../../assets/home13.jpg";
import home14 from "../../assets/home14.jpg";

// BEDROOM
import bedroom1 from "../../assets/bedroom1.jpg";
import bedroom2 from "../../assets/bedroom2.jpg";
import bedroom3 from "../../assets/bedroom3.jpg";
import bedroom4 from "../../assets/bedroom4.jpg";
import bedroom5 from "../../assets/bedroom5.jpg";
import bedroom6 from "../../assets/bedroom6.jpg";

// LIVING
import living1 from "../../assets/living1.jpg";
import living2 from "../../assets/living2.jpg";
import living3 from "../../assets/living3.jpg";
import living4 from "../../assets/living4.jpg";
import living5 from "../../assets/living5.jpg";
import living6 from "../../assets/living6.jpg";

// COMMERCIAL
import commercial1 from "../../assets/commercial1.jpg";
import commercial2 from "../../assets/commercial2.jpg";
import commercial3 from "../../assets/commercial3.jpg";
import commercial4 from "../../assets/commercial4.jpg";
import commercial5 from "../../assets/commercial5.jpg";
import commercial6 from "../../assets/commercial6.jpg";
import commercial7 from "../../assets/commercial7.jpg";
import commercial8 from "../../assets/commercial8.jpg";
import commercial9 from "../../assets/commercial9.jpg";
import commercial10 from "../../assets/commercial10.jpg";
import commercial11 from "../../assets/commercial11.jpg";
import commercial12 from "../../assets/commercial12.jpg";

const servicesData = {
  home: {
    title: "Home Interior",
    images: [home1, home2, home3, home4, home5, home6, home7,home8, 
      home9, home10, home11, home12, home13, home14],
  },
  bedroom: {
    title: "Bedroom Design",
    images: [bedroom1, bedroom2, bedroom2, bedroom3, bedroom4,  bedroom5, bedroom6],
  },
  living: {
    title: "Living Room",
    images: [living1, living2, living3, living4, living5, living6],
  },
  commercial: {
    title: "Commercial Interior",
    images: [commercial1, commercial2, commercial3, commercial4, commercial5, commercial6, commercial7,
      commercial8, commercial9, commercial10, commercial11, commercial12],
  },
};

const Services = () => {
  const [activeService, setActiveService] = useState("home");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="services" id="services">
      <h2>Our Services</h2>

      {/* SERVICE ICONS */}
      <div className="services-grid">
        {Object.keys(servicesData).map((key) => (
          <div
            key={key}
            className={`service-card ${activeService === key ? "active" : ""}`}
            onClick={() => setActiveService(key)}
          >
            {key === "home" && <FaHome />}
            {key === "bedroom" && <FaBed />}
            {key === "living" && <FaCouch />}
            {key === "commercial" && <FaBuilding />}
            <h3>{servicesData[key].title}</h3>
          </div>
        ))}
      </div>

      {/* IMAGE GALLERY */}
      <div className="service-gallery">
        {servicesData[activeService].images.map((img, index) => (
          <div
            className="service-img"
            key={index}
            onClick={() => openLightbox(index)}
          >
            <img src={img} alt="Service Work" />
          </div>
        ))}
      </div>

      {/* LIGHTBOX */}
      {lightboxOpen && (
        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          slides={servicesData[activeService].images.map((img) => ({ src: img }))}
          index={currentIndex}
          controller={{ closeOnBackdropClick: true }}
        />
      )}
    </section>
  );
};

export default Services;
