import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Hammer, Building, Settings, Landmark } from 'lucide-react';

export default function BusinessActivity() {
  const activities = [
    {
      icon: Leaf,
      title: 'Compostable Manufacturing',
      badge: 'CPCB & DRDO TECH',
      description: 'Specializing in manufacturing 100% compostable and biodegradable bags and packaging films leveraging DRDO technology to eliminate single-use plastics.',
      color: 'from-green-500/10 to-emerald-500/10',
      iconColor: 'text-[#2E7D32]',
      span: 'lg:col-span-7',
      glow: 'rgba(46,125,50,0.05)',
      badgeColor: 'bg-green-50 border-green-100 text-[#2E7D32]',
    },
    {
      icon: Hammer,
      title: 'Wood Carpentry',
      badge: 'PREMIUM CRAFT',
      description: 'Venturing into high-end wood carpentry, crafting sustainable, premium quality structural wood products and custom designer furniture.',
      color: 'from-amber-500/10 to-orange-500/10',
      iconColor: 'text-amber-600',
      span: 'lg:col-span-5',
      glow: 'rgba(217,119,6,0.05)',
      badgeColor: 'bg-amber-50 border-amber-100 text-amber-700',
    },
    {
      icon: Building,
      title: 'Civil Construction',
      badge: 'INFRASTRUCTURE',
      description: 'Registered service provider undertaking premium civil construction and structural development projects across public and private sectors.',
      color: 'from-blue-500/10 to-indigo-500/10',
      iconColor: 'text-blue-600',
      span: 'lg:col-span-4',
      glow: 'rgba(37,99,235,0.05)',
      badgeColor: 'bg-blue-50 border-blue-100 text-blue-700',
    },
    {
      icon: Settings,
      title: 'Industrial Supplies',
      badge: 'ENTERPRISE TRADE',
      description: 'Vast trading network in high-grade metals, structural bolts, nuts, heavy washers, process valves, and industrial grade pipelines.',
      color: 'from-purple-500/10 to-pink-500/10',
      iconColor: 'text-purple-600',
      span: 'lg:col-span-4',
      glow: 'rgba(147,51,234,0.05)',
      badgeColor: 'bg-purple-50 border-purple-100 text-purple-700',
    },
    {
      icon: Landmark,
      title: 'Government Projects',
      badge: 'PUBLIC WORKS',
      description: 'Successfully executing major government engineering, civil, and environmental sanitation infrastructure projects under state tenders.',
      color: 'from-teal-500/10 to-emerald-500/10',
      iconColor: 'text-teal-600',
      span: 'lg:col-span-4',
      glow: 'rgba(13,148,136,0.05)',
      badgeColor: 'bg-teal-50 border-teal-100 text-teal-700',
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
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  return (
    <section id="about" data-theme="light" className="relative py-28 bg-[#F2F6F0] overflow-hidden px-6 z-10 border-b border-green-150">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-green-100/20 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="px-4 py-1.5 rounded-full bg-forest/10 border border-forest/20 text-[#2E7D32] text-xs font-bold tracking-wider uppercase"
          >
            Business Activity
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 tracking-tight"
          >
            A Green Future For Us
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-gray-600 text-sm sm:text-base leading-relaxed"
          >
            Maa Shanti Green Earth Pvt. Ltd. specializes in manufacturing compostable and biodegradable bags and films, aligning with government initiatives to combat single-use plastics. Leveraging advanced DRDO-licensed technology, we produce eco-friendly alternatives. Parallel to our core eco-packaging line, we are a diversified enterprise active in state construction, carpentry, and strategic industrial trading.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
        >
          {activities.map((act, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.015,
                boxShadow: `0 20px 45px rgba(46,125,50,0.06), 0 0 25px ${act.glow}`,
                borderColor: 'rgba(46,125,50,0.15)'
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className={`group relative rounded-[28px] bg-white border border-green-100/70 p-8 lg:p-10 flex flex-col justify-between overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.015)] backdrop-blur-xl transition-all duration-300 ${act.span}`}
            >
              {/* Backglow element */}
              <div className={`absolute top-0 right-0 w-36 h-36 rounded-full bg-gradient-to-br ${act.color} blur-[50px] opacity-40 group-hover:opacity-75 transition-opacity duration-500`} />
              
              <div>
                {/* Icon & Badge row */}
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-green-50/50 border border-green-100/50 flex items-center justify-center ${act.iconColor} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <act.icon className="w-7 h-7" />
                  </div>
                  <span className={`text-[10px] tracking-[0.15em] font-extrabold px-3 py-1 rounded-full border ${act.badgeColor}`}>
                    {act.badge}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-900 relative z-10 transition-colors">
                  {act.title}
                </h3>

                {/* Card Description */}
                <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed relative z-10 transition-colors duration-300">
                  {act.description}
                </p>
              </div>

              {/* Arrow Indicator at bottom right */}
              <div className="mt-8 flex items-center justify-end relative z-10">
                <div className="w-8 h-8 rounded-full bg-green-50/60 border border-green-100 flex items-center justify-center text-gray-400 group-hover:text-white group-hover:bg-[#2E7D32] group-hover:border-[#2E7D32] transition-all duration-300 shadow-sm">
                  <svg className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              
              {/* Premium Shimmer sweep bar on hover */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-[#2E7D32]/5 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
