import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Globe, Fish, Activity, CloudRain, TrendingUp } from 'lucide-react';

export default function ProblemsSection() {
  const problems = [
    {
      icon: Trash2,
      title: 'Massive Waste Generation',
      stat: '60M Tonnes',
      description: 'India generates an overwhelming 60 million tonnes of plastic waste annually, creating an unsustainable garbage mountain.',
      glow: 'rgba(239,68,68,0.08)',
      borderColor: 'group-hover:border-red-500/30',
      iconColor: 'text-red-400',
    },
    {
      icon: Globe,
      title: 'Environmental Pollution',
      stat: '40% in Landfills',
      description: 'Over 40% of plastic waste is uncollected and ends up in pristine nature, polluting soil ecosystems and leaching toxic microplastics.',
      glow: 'rgba(249,115,22,0.08)',
      borderColor: 'group-hover:border-orange-500/30',
      iconColor: 'text-orange-400',
    },
    {
      icon: Fish,
      title: 'Threat to Marine Life',
      stat: '100K+ Annual Deaths',
      description: 'Runoff plastics choke rivers and marine sanctuaries, killing thousands of turtles, fish, and sea mammals every year.',
      glow: 'rgba(59,130,246,0.08)',
      borderColor: 'group-hover:border-blue-500/30',
      iconColor: 'text-blue-400',
    },
    {
      icon: Activity,
      title: 'Public Health Concerns',
      stat: 'Microplastics Found',
      description: 'Plastic fragments bioaccumulate in food crops and animal water systems, entering human bloodstream and organ structures.',
      glow: 'rgba(236,72,153,0.08)',
      borderColor: 'group-hover:border-pink-500/30',
      iconColor: 'text-pink-400',
    },
    {
      icon: CloudRain,
      title: 'Drainage & Flooding',
      stat: 'Blockage Trigger',
      description: 'Discarded shopping bags choke urban drainage channels, backing up storm pipes and triggering severe flash floods.',
      glow: 'rgba(20,184,166,0.08)',
      borderColor: 'group-hover:border-teal-500/30',
      iconColor: 'text-teal-400',
    },
    {
      icon: TrendingUp,
      title: 'Economic Burden',
      stat: 'Trillion-Scale Costs',
      description: 'Municipalities face exponential waste-handling expenditures, placing a massive tax-burden on economic development.',
      glow: 'rgba(168,85,247,0.08)',
      borderColor: 'group-hover:border-purple-500/30',
      iconColor: 'text-purple-400',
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
    <section data-theme="dark" className="relative py-28 bg-[#08120A] overflow-hidden px-6 z-10">
      
      {/* Background soft red glow on side, representing problem alerts */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-red-950/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-orange-950/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold tracking-wider uppercase"
          >
            The Climate Crisis
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight"
          >
            Problems We Solve
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-[#A0A0A0] text-sm sm:text-base leading-relaxed"
          >
            Every single-use plastic bag remains on Earth for over 500 years. We are actively tackling the systemic devastation that non-biodegradable waste inflicts on our cities, ecosystems, oceans, and bodies.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {problems.map((prob, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                scale: 1.015,
                boxShadow: `0 15px 35px rgba(0,0,0,0.5), 0 0 25px ${prob.glow}`,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className={`group relative rounded-[24px] bg-white/[0.01] border border-white/5 p-8 flex flex-col justify-between overflow-hidden backdrop-blur-xl transition-all duration-300 ${prob.borderColor}`}
            >
              {/* Backglow overlay */}
              <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-white/[0.01] group-hover:bg-white/[0.03] transition-colors duration-500 blur-[20px]" />
              
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center ${prob.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                    <prob.icon className="w-6 h-6" />
                  </div>
                  <span className={`text-[10px] tracking-wider font-extrabold px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 ${prob.iconColor}`}>
                    {prob.stat}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-display font-bold text-white group-hover:text-white transition-colors">
                  {prob.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm text-[#A0A0A0] leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                  {prob.description}
                </p>
              </div>

              {/* Reddish Danger warning dot */}
              <div className="mt-6 flex items-center gap-1.5 text-xs text-[#A0A0A0]/60 relative z-10">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                <span>Urgent Action Required</span>
              </div>

              {/* Shimmer sweep */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/5 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
