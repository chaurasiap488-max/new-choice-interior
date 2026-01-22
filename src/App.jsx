import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Services from './components/Navbar/Services'
import Projects from './components/Navbar/Projects'
import Contact from './components/Navbar/Contact'
import Footer from './components/Navbar/Footer'
import About from './components/Navbar/About'
import Hero from './components/Navbar/hero'



const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Services/>
      <Projects/>
      <Contact />
      <Footer/>
      <About />
      </div>
  )
}

export default App