import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { TrendingUp, Globe, MapPin, Target } from 'lucide-react';

// Viewport-triggered animated counter component
function CountUp({ value, duration = 1.5, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(() => {
    const end = parseFloat(value.toString().replace(/[^0-9.]/g, ''));
    return isNaN(end) ? value : 0;
  });
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    // Extract numerical value
    const end = parseFloat(value.toString().replace(/[^0-9.]/g, ''));
    if (isNaN(end)) return;
    
    const isFloat = value.toString().includes('.');
    const totalFrames = duration * 60;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // Cubic ease out
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = start + easeProgress * (end - start);
      
      setCount(isFloat ? current.toFixed(1) : Math.floor(current));

      if (frame >= totalFrames) {
        clearInterval(timer);
        setCount(value);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, duration, isInView]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

export default function MarketSize() {
  const [activeChart, setActiveChart] = useState('TAM');

  const marketCards = [
    {
      id: 'TAM',
      icon: Globe,
      type: 'TAM',
      scope: 'Total Addressable Market',
      title: 'Global Plastic Bag Market',
      primaryStat: '34',
      prefix: '$',
      suffix: ' Billion',
      details: [
        { label: 'Market (2023)', val: '$24.0 Billion' },
        { label: 'Market (2033)', val: '$34.0 Billion' },
        { label: 'CAGR Growth', val: '3.4% Annually' },
      ],
      progress: 100,
      glow: 'rgba(46,125,50,0.06)',
      color: 'from-green-500/10 to-emerald-500/10 border-green-200 text-[#2E7D32]',
    },
    {
      id: 'SAM',
      icon: MapPin,
      type: 'SAM',
      scope: 'Serviceable Addressable Market',
      title: 'India Packaging Market',
      primaryStat: '2.8',
      prefix: '$',
      suffix: ' Billion',
      details: [
        { label: 'Market (2023)', val: '$1.8 Billion' },
        { label: 'Market (2033)', val: '$2.8 Billion' },
        { label: 'CAGR Growth', val: '4.3% Annually' },
      ],
      progress: 65,
      glow: 'rgba(46,125,50,0.06)',
      color: 'from-[#2E7D32]/10 to-green-500/5 border-green-200 text-[#2E7D32]',
    },
    {
      id: 'SOM',
      icon: Target,
      type: 'SOM',
      scope: 'Serviceable Obtainable Market',
      title: 'Shanti Green Target (2029)',
      primaryStat: '200',
      prefix: '$',
      suffix: ' Million',
      details: [
        { label: 'Target SOM (2029)', val: '$200.0 Million' },
        { label: 'Est. Market Share', val: 'Approx 7.1% of SAM' },
        { label: 'Projected CAGR', val: '12.8% Capture' },
      ],
      progress: 35,
      glow: 'rgba(46,125,50,0.06)',
      color: 'from-green-500/5 to-emerald-500/5 border-green-200 text-[#2E7D32]',
    },
  ];

  const getChartData = (type) => {
    switch (type) {
      case 'TAM':
        return {
          years: ['2023', '2025', '2027', '2029', '2031', '2033'],
          values: [24, 25.8, 27.6, 29.5, 31.7, 34],
          path: 'M 50 250 Q 150 220 250 180 T 450 120 T 650 60',
          points: [
            { cx: 50, cy: 250, label: '$24.0B' },
            { cx: 170, cy: 210, label: '$26.1B' },
            { cx: 290, cy: 175, label: '$28.4B' },
            { cx: 410, cy: 135, label: '$30.2B' },
            { cx: 530, cy: 95, label: '$32.1B' },
            { cx: 650, cy: 60, label: '$34.0B' }
          ]
        };
      case 'SAM':
        return {
          years: ['2023', '2025', '2027', '2029', '2031', '2033'],
          values: [1.8, 1.98, 2.16, 2.36, 2.57, 2.8],
          path: 'M 50 270 Q 150 240 250 200 T 450 130 T 650 50',
          points: [
            { cx: 50, cy: 270, label: '$1.8B' },
            { cx: 170, cy: 235, label: '$1.98B' },
            { cx: 290, cy: 195, label: '$2.16B' },
            { cx: 410, cy: 145, label: '$2.36B' },
            { cx: 530, cy: 95, label: '$2.57B' },
            { cx: 650, cy: 50, label: '$2.80B' }
          ]
        };
      case 'SOM':
        default:
        return {
          years: ['2024', '2025', '2026', '2027', '2028', '2029'],
          values: [15, 32, 65, 110, 155, 200],
          path: 'M 50 280 Q 150 270 250 220 T 450 110 T 650 30',
          points: [
            { cx: 50, cy: 280, label: '$15.0M' },
            { cx: 170, cy: 260, label: '$32.0M' },
            { cx: 290, cy: 215, label: '$65.0M' },
            { cx: 410, cy: 155, label: '$110.0M' },
            { cx: 530, cy: 90, label: '$155.0M' },
            { cx: 650, cy: 30, label: '$200.0M' }
          ]
        };
    }
  };

  const chart = getChartData(activeChart);

  return (
    <section data-theme="light" className="relative py-28 bg-[#F2F6F0] overflow-hidden px-6 z-10 border-b border-green-150">
      
      {/* Dynamic blurred orbs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-green-100/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-4 py-1.5 rounded-full bg-forest/10 border border-forest/20 text-[#2E7D32] text-xs font-bold tracking-wider uppercase"
          >
            Market Opportunity
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 tracking-tight"
          >
            Growing Demand for Sustainable Packaging
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-gray-600 text-sm sm:text-base leading-relaxed"
          >
            Global statutory bans on single-use plastics are catalyzing a monumental market shift. Shanti Green Earth is strategically positioned to capture high-margin commercial shares in this high-growth ecosystem.
          </motion.p>
        </div>

        {/* Market Size Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {marketCards.map((card) => {
            const isSelected = activeChart === card.id;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setActiveChart(card.id)}
                whileHover={{ 
                  y: -5,
                  boxShadow: `0 15px 35px rgba(46,125,50,0.04), 0 0 20px ${card.glow}`,
                }}
                className={`group relative rounded-[28px] bg-white border p-8 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-300 ${
                  isSelected 
                    ? `border-[#2E7D32] shadow-[0_15px_35px_rgba(46,125,50,0.05)]` 
                    : 'border-green-100 hover:border-[#2E7D32]/50'
                }`}
              >
                {/* Backglow gradient background */}
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-br ${card.color} blur-[55px] opacity-10 group-hover:opacity-20 transition-opacity`} />
                
                <div>
                  {/* Top Scope and Icon Row */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#2E7D32] uppercase">
                      {card.scope}
                    </span>
                    <div className={`w-10 h-10 rounded-xl bg-green-50/50 border border-green-100 flex items-center justify-center ${isSelected ? 'text-[#2E7D32]' : 'text-gray-400'}`}>
                      <card.icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Stat Display */}
                  <div className="flex items-baseline text-gray-900">
                    <span className="text-4xl sm:text-5xl font-display font-black tracking-tight">
                      <CountUp value={card.primaryStat} prefix={card.prefix} suffix={card.suffix} />
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-display font-semibold text-gray-900">
                    {card.title}
                  </h3>

                  {/* Details Metrics */}
                  <div className="mt-6 space-y-3 pt-6 border-t border-green-100/50 text-xs text-gray-600">
                    {card.details.map((det, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span>{det.label}</span>
                        <span className="font-semibold text-gray-800">{det.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress Ring at bottom */}
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 group-hover:text-gray-700 transition-colors uppercase font-bold tracking-wider">
                    {isSelected ? '★ Active Dataset' : 'Click to view trend'}
                  </span>
                  
                  {/* Glowing Mini Progress Circle */}
                  <div className="relative w-9 h-9">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="18" cy="18" r="14" stroke="rgba(46,125,50,0.05)" strokeWidth="3" fill="none" />
                      <motion.circle
                        cx="18"
                        cy="18"
                        r="14"
                        stroke={isSelected ? '#2E7D32' : 'rgba(46,125,50,0.2)'}
                        strokeWidth="3"
                        fill="none"
                        initial={{ strokeDashoffset: 88 }}
                        animate={{ strokeDashoffset: 88 - (88 * card.progress) / 100 }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        style={{ strokeDasharray: 88 }}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-gray-800">
                      {card.type}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Animated Custom Chart Visual inside highly contrast dark-glass obsidian block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[32px] bg-[#08120A] border border-white/5 p-8 lg:p-12 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle grid lines background inside chart */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 relative z-10">
            <div>
              <span className="text-[10px] font-extrabold tracking-widest text-[#8BC34A] uppercase">Strategic Analytics</span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-1">
                {activeChart === 'TAM' && 'Global Plastic Bag Market Expansion'}
                {activeChart === 'SAM' && 'India Eco-Packaging Market Inflow'}
                {activeChart === 'SOM' && 'Shanti Green Target Acquisition (SOM)'}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 bg-white/[0.03] border border-white/5 rounded-xl p-1 shrink-0 text-xs font-bold text-[#A0A0A0]">
              {['TAM', 'SAM', 'SOM'].map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveChart(type)}
                  className={`px-4.5 py-2 rounded-lg transition-all duration-300 ${
                    activeChart === type 
                      ? 'bg-[#2E7D32] text-white shadow-sm' 
                      : 'hover:text-white hover:bg-white/[0.02]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* SVG Line Chart Container */}
          <div className="w-full aspect-[2.2/1] min-h-[220px] max-h-[360px] relative mt-4">
            
            {/* Chart Area */}
            <svg viewBox="0 0 700 300" className="w-full h-full overflow-visible">
              
              {/* Y-Axis Guideline grids */}
              <line x1="50" y1="60" x2="650" y2="60" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />
              <line x1="50" y1="120" x2="650" y2="120" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />
              <line x1="50" y1="180" x2="650" y2="180" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />
              <line x1="50" y1="240" x2="650" y2="240" stroke="rgba(255,255,255,0.04)" strokeDasharray="5,5" />
              
              {/* Horizontal zero base line */}
              <line x1="50" y1="280" x2="650" y2="280" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

              {/* Animated Growth Line */}
              <AnimatePresence mode="wait">
                <motion.path
                  key={activeChart}
                  d={chart.path}
                  fill="none"
                  stroke={activeChart === 'SOM' ? '#F5F1E8' : '#8BC34A'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  exit={{ pathLength: 0, opacity: 0 }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                  className="filter drop-shadow-[0_4px_12px_rgba(139,195,74,0.4)]"
                />
              </AnimatePresence>

              {/* Gradient glow fill underneath active chart line */}
              <AnimatePresence mode="wait">
                <motion.path
                  key={`fill-${activeChart}`}
                  d={`${chart.path} L 650 280 L 50 280 Z`}
                  fill={activeChart === 'SOM' ? 'url(#som-gradient)' : 'url(#green-gradient)'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.15 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                />
              </AnimatePresence>

              {/* Glowing Coordinate Dots along path */}
              {chart.points.map((pt, idx) => (
                <g key={`${activeChart}-pt-${idx}`}>
                  {/* Glowing halo */}
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r="8.5"
                    fill={activeChart === 'SOM' ? '#F5F1E8' : '#8BC34A'}
                    className="opacity-20 animate-ping"
                    style={{ animationDuration: '3s', animationDelay: `${idx * 0.1}s` }}
                  />
                  {/* Solid dot */}
                  <motion.circle
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 120, delay: 0.4 + idx * 0.08 }}
                    cx={pt.cx}
                    cy={pt.cy}
                    r="4.5"
                    fill="#08120A"
                    stroke={activeChart === 'SOM' ? '#F5F1E8' : '#8BC34A'}
                    strokeWidth="3"
                    className="cursor-pointer"
                  />
                  {/* Tooltip labels */}
                  <motion.text
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 + idx * 0.08 }}
                    x={pt.cx}
                    y={pt.cy - 14}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    className="text-[9.5px] font-sans font-black tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                  >
                    {pt.label}
                  </motion.text>
                </g>
              ))}

              {/* Define color gradients for SVG fill */}
              <defs>
                <linearGradient id="green-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8BC34A" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#2E7D32" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="som-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5F1E8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#08120A" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* X-Axis labels */}
            <div className="flex justify-between px-6 pt-2 border-t border-white/5 text-[10.5px] font-bold text-[#A0A0A0] uppercase tracking-wider">
              {chart.years.map((year, index) => (
                <span key={index}>{year}</span>
              ))}
            </div>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-mint/80 bg-mint/5 border border-mint/10 rounded-xl p-3.5 max-w-lg mx-auto">
            <TrendingUp className="w-4.5 h-4.5 shrink-0" />
            <span className="font-semibold leading-relaxed">
              Industrial projections represent steady compound annual increases driven by zero-plastic regulations.
            </span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
