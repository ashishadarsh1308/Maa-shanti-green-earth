import React from 'react';

function Footer({ theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <footer className={`py-12 border-t text-center text-xs relative z-10 transition-colors duration-500 ${
      isDark 
        ? 'border-white/5 bg-transparent text-gray-400' 
        : 'border-beige bg-white text-eco-gray'
    }`}>
      <p>© 2026 Maa Shanti Green Earth Pvt. Ltd. All rights reserved.</p>
      <p className={`mt-2 text-[10px] ${isDark ? 'text-gray-500' : 'text-eco-gray/70'}`}>
        CPCB Certified Compostable Bags Manufacturer. ISO 17088 compliant. Supporting 100% circular zero-plastic eco packaging.
      </p>
    </footer>
  );
}

export default Footer;
