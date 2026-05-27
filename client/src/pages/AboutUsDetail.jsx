import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import AboutHero from '../components/AboutHero';
import BusinessActivity from '../components/BusinessActivity';
import ProblemsSection from '../components/ProblemsSection';
import SolutionsSection from '../components/SolutionsSection';
import MarketSize from '../components/MarketSize';
import MissionVision from '../components/MissionVision';
import StatsSection from '../components/StatsSection';
import WhyChooseUs from '../components/WhyChooseUs';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

function AboutUsDetail() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [navbarTheme, setNavbarTheme] = useState('dark');

  // Dynamically set descriptive SEO Meta details and scroll observer on mount
  useEffect(() => {
    window.scrollTo(0, 0); // Force scroll to the top of the page on route load
    document.title = "About Us | Maa Shanti Green Earth | Sustainable Packaging Manufacturer";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', "Maa Shanti Green Earth Pvt. Ltd. is Bihar's premier manufacturer of CPCB-certified 100% compostable and biodegradable packaging bags, packaging films, and eco-friendly alternatives leveraging DRDO green technology parameters.");

    // Setup intersection observer to dynamically switch navbar theme based on active section background
    const sections = document.querySelectorAll('section[data-theme]');
    const observerOptions = {
      root: null,
      rootMargin: '-80px 0px -80% 0px', // Trigger when section is active in the navbar region
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const theme = entry.target.getAttribute('data-theme');
          setNavbarTheme(theme);
        }
      });
    }, observerOptions);

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-mint/30 selection:text-forest overflow-x-hidden">

      {/* Premium Sticky Navigation */}
      <Navbar
        isQuoteOpen={isQuoteOpen}
        setIsQuoteOpen={setIsQuoteOpen}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        theme={navbarTheme}
      />

      {/* Modular Premium Sections */}
      <AboutHero />

      <BusinessActivity />

      <ProblemsSection />

      <SolutionsSection />

      <MarketSize />

      <StatsSection />

      <WhyChooseUs />

      <CTASection />

      {/* Premium Footer */}
      <Footer theme="dark" />

    </div>
  );
}

export default AboutUsDetail;
