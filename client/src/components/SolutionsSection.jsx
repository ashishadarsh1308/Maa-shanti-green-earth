import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, ShieldAlert, Sparkles, Award } from 'lucide-react';

export default function SolutionsSection() {
  const [currentDay, setCurrentDay] = useState(180); // Default to showing fully decomposed
  
  const days = [0, 45, 90, 135, 180];

  const getCompostableState = (day) => {
    switch (day) {
      case 0:
        return {
          label: 'Freshly manufactured corn-starch bag',
          progressText: '100% Solid & Durable',
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          plantOpacity: 0,
          plantScale: 0,
        };
      case 45:
        return {
          label: 'Moisture & microbes begin fragmenting polymers',
          progressText: '25% Fragmented',
          opacity: 0.75,
          scale: 0.95,
          filter: 'blur(1px) contrast(80%)',
          plantOpacity: 0,
          plantScale: 0,
        };
      case 90:
        return {
          label: 'CO2, water, and biomass break down completely',
          progressText: '50% Disintegrated',
          opacity: 0.5,
          scale: 0.85,
          filter: 'blur(3px) contrast(60%)',
          plantOpacity: 0.1,
          plantScale: 0.3,
        };
      case 135:
        return {
          label: 'Microbes consume materials, turning it into rich soil',
          progressText: '85% Biodegraded',
          opacity: 0.25,
          scale: 0.75,
          filter: 'blur(6px) contrast(40%)',
          plantOpacity: 0.5,
          plantScale: 0.7,
        };
      case 180:
        default:
        return {
          label: 'Completely returned to nature as rich organic compost',
          progressText: '100% Decomposed (Biomass)',
          opacity: 0,
          scale: 0.5,
          filter: 'blur(12px) contrast(10%)',
          plantOpacity: 1,
          plantScale: 1,
        };
    }
  };

  const compState = getCompostableState(currentDay);

  return (
    <section data-theme="light" className="relative py-28 bg-gradient-to-b from-white to-[#F2F6F0] overflow-hidden px-6 z-10 border-b border-green-150">
      {/* Background soft glowing blur */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-green-50 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-emerald-50 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-4 py-1.5 rounded-full bg-forest/10 border border-forest/20 text-[#2E7D32] text-xs font-bold tracking-wider uppercase"
          >
            The Ultimate Alternative
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 tracking-tight"
          >
            Our Sustainable Solution
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-gray-600 text-sm sm:text-base leading-relaxed"
          >
            We deploy highly advanced biopolymers to manufacture structural bags that offer the exact strength and tensile reliability of petroleum plastics, but decompose completely into natural biomass.
          </motion.p>
        </div>

        {/* 2 Large Glass Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="group relative rounded-[28px] bg-[#F9FBF7] border border-green-100 p-8 lg:p-12 flex flex-col md:flex-row items-start gap-6 shadow-[0_4px_30px_rgba(0,0,0,0.01)]"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#2E7D32]/10 border border-[#2E7D32]/25 flex items-center justify-center text-[#2E7D32] shrink-0 group-hover:scale-110 transition-transform">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold tracking-widest text-[#2E7D32] uppercase">Material Innovation</span>
              <h3 className="mt-2 text-2xl font-display font-bold text-gray-900">🌽 Sustainable Materials</h3>
              <p className="mt-4 text-gray-600 leading-relaxed text-sm sm:text-base">
                We use pure plant-based materials like corn starch, vegetable oil derivatives, and compostable PBAT biopolymers. This eliminates petroleum dependency, cuts CO2 production emissions by over 70%, and fosters a perfect circular economy.
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="group relative rounded-[28px] bg-[#F9FBF7] border border-green-100 p-8 lg:p-12 flex flex-col md:flex-row items-start gap-6 shadow-[0_4px_30px_rgba(0,0,0,0.01)]"
          >
            <div className="w-14 h-14 rounded-2xl bg-green-50 border border-green-200 flex items-center justify-center text-[#8BC34A] shrink-0 group-hover:scale-110 transition-transform">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold tracking-widest text-[#8BC34A] uppercase">Zero Environmental footprint</span>
              <h3 className="mt-2 text-2xl font-display font-bold text-gray-900">♻ Complete Breakdown</h3>
              <p className="mt-4 text-gray-600 leading-relaxed text-sm sm:text-base">
                Our bags break down fully within 180 days under standard industrial or domestic composting environments. They turn into organic humus, water, and CO2, leaving absolutely zero toxic chemical residues or persistent microplastics in the ecosystem.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Interactive Comparison Visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[32px] bg-[#F9FBF7] border border-green-100 p-8 lg:p-12 shadow-[0_4px_30px_rgba(46,125,50,0.02)]"
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Interactive controls */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 flex items-center gap-2">
                Time-Lapse Biodegradation Comparator 
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Use the interactive slider below to select the time period. Witness how the molecular structure of our corn-starch materials dissolves harmlessly back into soil nutrients, compared to petroleum plastic which remains toxic and permanent.
              </p>

              {/* Day Slider */}
              <div className="space-y-4 pt-4">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
                  <span>Day 0</span>
                  <span>Day 180</span>
                </div>

                <div className="relative flex items-center">
                  <input
                    type="range"
                    min="0"
                    max="180"
                    step="45"
                    value={currentDay}
                    onChange={(e) => setCurrentDay(Number(e.target.value))}
                    className="w-full h-2 rounded-full bg-green-100 outline-none appearance-none cursor-pointer accent-[#2E7D32]"
                  />
                </div>

                {/* Day selector buttons for clickability */}
                <div className="flex justify-between gap-2 pt-2">
                  {days.map((day) => (
                    <button
                      key={day}
                      onClick={() => setCurrentDay(day)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all duration-300 ${
                        currentDay === day
                          ? 'bg-[#2E7D32] border-[#2E7D32] text-white shadow-sm'
                          : 'bg-white border-green-100 text-gray-600 hover:bg-green-50'
                      }`}
                    >
                      Day {day}
                    </button>
                  ))}
                </div>
              </div>

              {/* Details card */}
              <div className="p-5 rounded-2xl bg-white border border-green-100 shadow-sm">
                <p className="text-[10px] uppercase tracking-widest text-[#2E7D32] font-extrabold">Composting Stage Details</p>
                <p className="mt-2 text-sm text-gray-900 font-semibold">{compState.progressText}</p>
                <p className="mt-1 text-xs text-gray-600 leading-relaxed">{compState.label}</p>
              </div>
            </div>

            {/* Visual Display */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-6 items-stretch">
              
              {/* Left Column: Plastic Bag */}
              <div className="rounded-2xl bg-red-50/50 border border-red-200 p-6 flex flex-col justify-between items-center text-center relative overflow-hidden shadow-sm">
                
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 border border-red-200 text-red-700 text-[10px] font-bold tracking-wider uppercase">
                    <ShieldAlert className="w-3 h-3" />
                    Single-Use Plastic
                  </span>
                  <p className="mt-2 text-xs text-gray-500">Time Horizon: 500+ Years</p>
                </div>

                {/* Constant Plastic Bag Art */}
                <div className="w-32 h-32 my-8 flex items-center justify-center relative">
                  {/* Floating toxic bubbles */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="absolute top-2 left-4 text-xs opacity-50"
                  >
                    ☢️
                  </motion.div>
                  <motion.div 
                    animate={{ y: [0, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 5, delay: 1 }}
                    className="absolute bottom-4 right-4 text-[10px] opacity-40"
                  >
                    ☠️
                  </motion.div>

                  {/* Plastic icon drawing */}
                  <svg className="w-20 h-20 text-red-500/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z" />
                    <path d="M3 6h18" />
                    <path d="M16 10a4 4 0 01-8 0" />
                  </svg>
                </div>

                <div className="w-full bg-white border border-red-100 rounded-xl p-3 text-[11px] text-red-600 font-semibold leading-snug">
                  🛑 No Degradation. Breaks down into poisonous microplastics only.
                </div>
              </div>

              {/* Right Column: Compostable Bag */}
              <div className="rounded-2xl bg-emerald-50/30 border border-green-200 p-6 flex flex-col justify-between items-center text-center relative overflow-hidden shadow-sm">
                
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-[#2E7D32] text-[10px] font-bold tracking-wider uppercase">
                    <Leaf className="w-3 h-3 animate-spin" style={{ animationDuration: '8s' }} />
                    Shanti Green Earth
                  </span>
                  <p className="mt-2 text-xs text-gray-500">Time Horizon: 180 Days</p>
                </div>

                {/* Animated Compostable Bag Art */}
                <div className="w-32 h-32 my-8 flex items-center justify-center relative">
                  
                  {/* Bag representation, fades out as Day increases */}
                  <motion.div
                    animate={{ 
                      scale: compState.scale,
                      opacity: compState.opacity,
                      filter: compState.filter,
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="absolute"
                  >
                    <svg className="w-20 h-20 text-[#8BC34A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z" strokeDasharray={currentDay > 0 ? "5, 5" : "none"} />
                      <path d="M3 6h18" />
                      <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                  </motion.div>

                  {/* Plant representation, grows as Day increases */}
                  <motion.div
                    animate={{ 
                      scale: compState.plantScale,
                      opacity: compState.plantOpacity,
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="absolute flex flex-col items-center"
                  >
                    <div className="relative">
                      {/* Leaf glow */}
                      <div className="absolute -inset-1 rounded-full bg-green-200/50 blur-[6px] animate-ping" />
                      <Leaf className="w-16 h-16 text-[#2E7D32] filter drop-shadow-[0_0_10px_rgba(46,125,50,0.3)]" />
                    </div>
                    <span className="text-[10px] font-extrabold text-[#2E7D32] uppercase tracking-widest mt-2">Biomass</span>
                  </motion.div>
                </div>

                <div className="w-full bg-white border border-green-100 rounded-xl p-3 text-[11px] text-[#2E7D32] font-semibold leading-snug">
                  🌱 complete breakdown. Enriches soil nutrition as organic biomass.
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
