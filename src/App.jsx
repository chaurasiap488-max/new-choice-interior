import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Navbar/hero";
import Services from "./components/Navbar/Services";
import Projects from "./components/Navbar/Projects";
import WorkVideo from "./components/Navbar/WorkVideo";
import Contact from "./components/Navbar/Contact";
import About from "./components/Navbar/About";
import Footer from "./components/Navbar/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />

      <Services />

      <Projects />

      {/* Work in progress videos + images */}
      <WorkVideo />

      <Contact />

      <About />

      <Footer />
    </div>
  );
};

export default App;
