import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, Trash, CheckCircle2, ShieldCheck, Flame } from 'lucide-react';

function StatCount({ value, duration = 1.5, suffix = "", prefix = "" }) {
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
      const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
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

export default function StatsSection() {
  const stats = [
    {
      icon: Calendar,
      value: '180',
      suffix: ' Days',
      label: 'Biodegradation Time',
      subtext: 'CPCB standard composting window',
      glow: 'rgba(46,125,50,0.03)',
      color: 'text-[#2E7D32]',
      badgeColor: 'bg-green-50 border-green-100',
    },
    {
      icon: Trash,
      value: '0',
      suffix: '%',
      label: 'Toxic Residue',
      subtext: 'Zero harmful chemical leachates',
      glow: 'rgba(239,68,68,0.03)',
      color: 'text-red-600',
      badgeColor: 'bg-red-50 border-red-100',
    },
    {
      icon: CheckCircle2,
      value: '100',
      suffix: '%',
      label: 'Environmental Compliance',
      subtext: 'Full support for statutory regulations',
      glow: 'rgba(16,185,129,0.03)',
      color: 'text-emerald-600',
      badgeColor: 'bg-emerald-50 border-emerald-100',
    },
    {
      icon: Flame,
      value: '75',
      suffix: ' kg/hr',
      label: 'Production Capacity',
      subtext: 'Industrial high-volume manufacturing',
      glow: 'rgba(245,158,11,0.03)',
      color: 'text-amber-600',
      badgeColor: 'bg-amber-50 border-amber-100',
    },
    {
      icon: ShieldCheck,
      value: 'Approved',
      isText: true,
      label: 'CPCB Certified',
      subtext: '100% Genuine Compostable License',
      glow: 'rgba(20,184,166,0.03)',
      color: 'text-teal-600',
      badgeColor: 'bg-teal-50 border-teal-100',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 85, damping: 15 }
    }
  };

  return (
    <section data-theme="light" className="relative py-28 bg-gradient-to-b from-white to-[#F2F6F0] overflow-hidden px-6 z-10 border-b border-green-150">
      
      {/* Background neon elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] rounded-full bg-green-50/50 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-4 py-1.5 rounded-full bg-forest/10 border border-forest/20 text-[#2E7D32] text-xs font-bold tracking-wider uppercase"
          >
            Scale & Impact
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 tracking-tight"
          >
            Our Environmental Impact
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-gray-600 text-sm sm:text-base leading-relaxed"
          >
            Real metrics. Genuine certification. We build trust through verifiable operational scales that confirm our dedication to standard environmental preservation.
          </motion.p>
        </div>

        {/* 5 Stats Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                boxShadow: `0 15px 30px rgba(46,125,50,0.05), 0 0 20px ${stat.glow}`,
                borderColor: 'rgba(46,125,50,0.15)'
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="group relative rounded-2xl bg-white border border-green-100/70 p-6 flex flex-col justify-between overflow-hidden shadow-[0_4px_25px_rgba(0,0,0,0.01)] transition-all duration-300"
            >
              {/* Backglow glow block */}
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br from-white/0 to-green-50/20 blur-[25px] opacity-20 group-hover:opacity-40 transition-opacity`} />
              
              <div>
                {/* Icon row */}
                <div className="flex items-center justify-between mb-6 relative z-10">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${stat.badgeColor} ${stat.color} group-hover:scale-110 group-hover:rotate-2 transition-transform duration-300`}>
                    <stat.icon className="w-5.5 h-5.5" />
                  </div>
                </div>

                {/* Primary Stat Counter */}
                <div className={`text-3xl sm:text-4xl font-display font-black tracking-tight ${stat.color} relative z-10`}>
                  {stat.isText ? (
                    <span className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide">{stat.value}</span>
                  ) : (
                    <StatCount value={stat.value} suffix={stat.suffix} />
                  )}
                </div>

                {/* Label */}
                <h3 className="mt-4 text-sm font-display font-bold text-gray-900 relative z-10">
                  {stat.label}
                </h3>

                {/* Subtext */}
                <p className="mt-2 text-xs text-gray-500 leading-normal relative z-10 group-hover:text-gray-700 transition-colors">
                  {stat.subtext}
                </p>
              </div>

              {/* Bottom decorative bar */}
              <div className="mt-6 w-full h-0.5 bg-green-50 rounded-full overflow-hidden relative z-10">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.2 + index * 0.1 }}
                  className={`h-full bg-gradient-to-r ${index % 2 === 0 ? 'from-[#2E7D32] to-[#8BC34A]' : 'from-mint to-[#2E7D32]'}`}
                />
              </div>

              {/* Shimmer effect */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-[#2E7D32]/5 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
