import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import MissionVision from '../components/MissionVision';
import Products from '../components/Products';
import AboutUs from '../components/AboutUs';
import Certifications from '../components/Certifications';
import Manufacturing from '../components/Manufacturing';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

function Home() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-charcoal selection:bg-mint/30 selection:text-forest overflow-x-hidden">

      {/* Premium Sticky Navigation Menu */}
      <Navbar
        isQuoteOpen={isQuoteOpen}
        setIsQuoteOpen={setIsQuoteOpen}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Modular Section Components */}
      <Hero setIsQuoteOpen={setIsQuoteOpen} />

      <MissionVision />

      <AboutUs />

      <Certifications />

      <Manufacturing />

      <Contact />

      <Footer />

    </div>
  );
}

export default Home;
