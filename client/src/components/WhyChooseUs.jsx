import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Factory, FileCheck2, FlaskConical, Truck, Recycle } from 'lucide-react';

export default function WhyChooseUs() {
  const cards = [
    {
      icon: Leaf,
      title: 'Sustainable Materials',
      description: 'Manufactured purely from plant-based polymers and organic matter. Completely biodegradable, renewable, and eco-sustainable.',
      glow: 'rgba(46,125,50,0.04)',
      iconColor: 'text-mint',
      badgeColor: 'bg-green-50 border-green-100',
    },
    {
      icon: Factory,
      title: 'Advanced Manufacturing',
      description: 'Equipped with state-of-the-art automatic film extrusion and bag cutting plants, maintaining pristine quality and thickness consistency.',
      glow: 'rgba(46,125,50,0.04)',
      iconColor: 'text-[#2E7D32]',
      badgeColor: 'bg-green-50 border-green-100',
    },
    {
      icon: FileCheck2,
      title: 'CPCB Approved',
      description: 'Fully authorized by Central Pollution Control Board (CPCB), Ministry of Environment, Forest and Climate Change, Govt. of India.',
      glow: 'rgba(20,184,166,0.04)',
      iconColor: 'text-teal-600',
      badgeColor: 'bg-teal-50 border-teal-100',
    },
    {
      icon: FlaskConical,
      title: 'DRDO Technology',
      description: 'Leveraging cutting-edge compostable technology parameters licensed under prestigious defense research specifications (DRDO).',
      glow: 'rgba(59,130,246,0.04)',
      iconColor: 'text-blue-600',
      badgeColor: 'bg-blue-50 border-blue-100',
    },
    {
      icon: Truck,
      title: 'Reliable Supply Chain',
      description: 'Comprehensive state-wide distribution network facilitating rapid bulk orders, customized client branding, and secure shipping.',
      glow: 'rgba(245,158,11,0.04)',
      iconColor: 'text-amber-600',
      badgeColor: 'bg-amber-50 border-amber-100',
    },
    {
      icon: Recycle,
      title: 'Environmental Commitment',
      description: 'Strict adherence to global circular economy metrics, assisting enterprises in reducing carbon footprint and earning green EPR credits.',
      glow: 'rgba(168,85,247,0.04)',
      iconColor: 'text-purple-600',
      badgeColor: 'bg-purple-50 border-purple-100',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 85, damping: 15 }
    }
  };

  return (
    <section data-theme="light" className="relative py-28 bg-[#F2F6F0] overflow-hidden px-6 z-10 border-b border-green-150">
      
      {/* Background glowing highlights */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] rounded-full bg-green-100/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-4 py-1.5 rounded-full bg-forest/10 border border-forest/20 text-[#2E7D32] text-xs font-bold tracking-wider uppercase"
          >
            The Shanti Edge
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 tracking-tight"
          >
            Why Choose Us
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-gray-600 text-sm sm:text-base leading-relaxed"
          >
            We are more than a bag factory. We are a high-technology scientific packaging organization providing certified, scalable, and fully commercialized circular alternatives.
          </motion.p>
        </div>

        {/* 6 Grid Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                scale: 1.015,
                boxShadow: `0 15px 35px rgba(46,125,50,0.05), 0 0 20px ${card.glow}`,
                borderColor: 'rgba(46,125,50,0.15)'
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="group relative rounded-2xl bg-white border border-green-100/70 p-8 flex flex-col items-start overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.015)] transition-all duration-300"
            >
              {/* Backglow glow ring on card */}
              <div className={`absolute top-0 right-0 w-28 h-28 rounded-full bg-gradient-to-br from-white/0 to-green-50/20 blur-[25px] opacity-20 group-hover:opacity-40 transition-opacity`} />
              
              {/* Animated Floating Icon */}
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${card.badgeColor} ${card.iconColor} mb-6 group-hover:scale-110 group-hover:rotate-2 transition-transform duration-300`}>
                <card.icon className="w-6 h-6" />
              </div>

              {/* Card Title */}
              <h3 className="text-lg font-display font-bold text-gray-900 group-hover:text-[#2E7D32] transition-colors">
                {card.title}
              </h3>

              {/* Card Description */}
              <p className="mt-3 text-sm text-gray-600 leading-relaxed transition-colors duration-300">
                {card.description}
              </p>
              
              {/* Shimmer sweep bar */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-[#2E7D32]/5 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
