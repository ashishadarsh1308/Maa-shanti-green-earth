import React from 'react';
import { motion } from 'framer-motion';

export default function CTASection() {
  // Particles for floating backdrop
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: Math.random() * 12 + 10,
  }));

  return (
    <section data-theme="dark" className="relative py-32 bg-[#08120A] overflow-hidden px-6 z-10">
      
      {/* Dynamic shifting aurora gradient backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_120%,rgba(46,125,50,0.15),transparent_60%),radial-gradient(circle_at_80%_-20%,rgba(139,195,74,0.15),transparent_60%)] pointer-events-none" />

      {/* Large glowing orbs that animate slowly in space */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[#2E7D32]/10 blur-[130px] pointer-events-none"
      />

      {/* Floating particles */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-mint"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.top,
            }}
            animate={{
              y: [0, -80, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-20">
        
        {/* Inner Glass Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 70, damping: 15 }}
          className="relative rounded-[40px] bg-white/[0.01] border border-white/5 p-10 sm:p-16 lg:p-20 text-center overflow-hidden backdrop-blur-2xl shadow-2xl"
        >
          {/* Inner radial gradient halo */}
          <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(139,195,74,0.03)_0%,transparent_75%] pointer-events-none" />

          {/* Accent small tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.2)] text-mint text-xs font-bold tracking-wider uppercase mb-8">
            🌱 Join the Green Revolution
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-[1.1] max-w-3xl mx-auto">
            Join India's <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-mint to-forest-light bg-clip-text text-transparent">Green Future</span>
          </h2>

          {/* Description */}
          <p className="mt-6 text-base sm:text-lg text-[#A0A0A0] leading-relaxed max-w-2xl mx-auto">
            Together we can eliminate harmful single-use plastics, comply with government directives, and build a cleaner, greener tomorrow for future generations.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 max-w-md mx-auto sm:max-w-none">
            
            {/* Quote Drawer button */}
            <button
              onClick={() => {
                // If there's an RFQ trigger, we simulate clicking Navbar's Quote Button or trigger globally
                const event = new CustomEvent('openQuoteDrawer');
                window.dispatchEvent(event);
              }}
              className="relative overflow-hidden w-full sm:w-auto px-8 py-4 rounded-full text-sm font-bold text-white bg-gradient-to-r from-forest to-mint hover:shadow-[0_0_35px_rgba(139,195,74,0.3)] transition-all duration-500 hover:scale-[1.03] active:scale-[0.98] group cursor-pointer"
            >
              <span className="relative z-10 flex items-center justify-center gap-1.5">
                Get Quote
                <svg className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              </span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
              {/* Shine sweep overlay */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-40 group-hover:animate-shimmer" />
            </button>

            {/* Explore Products Button */}
            <a
              href="#products"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-bold text-white bg-white/[0.03] border border-white/10 hover:border-white/25 hover:bg-white/[0.08] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] text-center"
            >
              Explore Products
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
