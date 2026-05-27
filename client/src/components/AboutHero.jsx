import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import earthImage from '../assets/earth-sustainability.png';

export default function AboutHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Spring animations for high-performance mouse parallax on Earth
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { stiffness: 100, damping: 25 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  // Parallax translation mapping
  const moveX = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const moveY = useTransform(springY, [-0.5, 0.5], [-30, 30]);

  const handleMouseMove = (e) => {
    const { clientWidth, clientHeight } = e.currentTarget;
    const { clientX, clientY } = e;
    
    // Normalizing mouse positions between -0.5 and 0.5
    const normalizedX = (clientX / clientWidth) - 0.5;
    const normalizedY = (clientY / clientHeight) - 0.5;

    x.set(normalizedX);
    y.set(normalizedY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Particles for floating background effect
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <section 
      data-theme="dark"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen bg-[#08120A] pt-28 pb-20 flex items-center justify-center overflow-hidden z-10 px-6"
    >
      {/* Immersive radial background gradient */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(46,125,50,0.06)_0%,rgba(8,18,10,1)_80%] pointer-events-none" />

      {/* Floating glowing orbs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-forest/15 blur-[160px] animate-pulse pointer-events-none" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/2 -right-40 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-mint/10 blur-[140px] pointer-events-none animate-pulse" style={{ animationDuration: '12s' }} />

      {/* Subtle particle system */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-mint/30"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.top,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0.2, 0.8, 0.2],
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

      <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-20">
        
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
          {/* Green glass pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.2)] backdrop-blur-md text-mint text-xs font-semibold tracking-wide uppercase mb-6"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-mint"></span>
            </span>
            🌱 Bihar's Sustainable Packaging Manufacturer
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.1] tracking-tight"
          >
            Building a Greener Future <br />
            Through <span className="bg-gradient-to-r from-mint to-forest-light bg-clip-text text-transparent">Sustainable Packaging</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-[#A0A0A0] leading-relaxed max-w-2xl"
          >
            Maa Shanti Green Earth Pvt. Ltd. is committed to replacing harmful single-use plastics with sustainable compostable alternatives that help protect our environment and future generations.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4 sm:gap-5 w-full sm:w-auto"
          >
            {/* Primary CTA button with custom hover shine overlay */}
            <a
              href="#products"
              className="relative overflow-hidden w-full sm:w-auto px-8 py-4 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#2E7D32] to-[#8BC34A] hover:shadow-[0_0_35px_rgba(139,195,74,0.3)] transition-all duration-500 hover:scale-[1.03] active:scale-[0.98] group text-center"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explore Products
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              </span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              {/* Premium shining bar */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-40 group-hover:animate-shimmer" />
            </a>

            {/* Secondary Glass CTA Button */}
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-sm font-bold text-white bg-white/[0.03] border border-white/10 hover:border-white/25 hover:bg-white/[0.08] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] text-center"
            >
              Get Quote
            </a>
          </motion.div>
        </div>

        {/* Right Side Earth Visual */}
        <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: moveX, y: moveY }}
            className="relative w-full max-w-[320px] sm:max-w-[400px] lg:max-w-none aspect-square flex items-center justify-center"
          >
            {/* Glowing ring backgrounds behind Earth */}
            <div className="absolute w-[85%] h-[85%] rounded-full bg-radial-[circle,rgba(139,195,74,0.15)_0%,transparent_70%] blur-[40px] pointer-events-none animate-pulse" />
            <div className="absolute w-[95%] h-[95%] rounded-full border border-mint/10 animate-spin" style={{ animationDuration: '60s' }} />
            <div className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-forest/10 animate-spin" style={{ animationDuration: '40s', animationDirection: 'reverse' }} />

            {/* Earth image container with floating animation */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 2, -2, 0] 
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-[90%] h-[90%] flex items-center justify-center"
            >
              {/* Outer soft green glow overlay */}
              <div className="absolute inset-0 rounded-full shadow-[0_0_60px_rgba(139,195,74,0.25)] mix-blend-screen pointer-events-none" />
              
              <img
                src={earthImage}
                alt="Maa Shanti Sustainable Earth"
                className="w-full h-full object-contain pointer-events-none select-none z-10 filter drop-shadow-[0_10px_35px_rgba(0,0,0,0.5)]"
              />
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
