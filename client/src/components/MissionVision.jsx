import React from "react";
import { motion } from "framer-motion";

const missionTags = [
  "🌱 Eco-Friendly",
  "⚙️ Responsible",
  "♻️ Sustainable",
  "🤝 Community First",
];

const visionTags = [
  "🌍 Environmental",
  "📜 Compliance",
  "🚀 Innovation",
  "🔮 Future Ready",
];

const Tag = ({ text, theme = 'light' }) => (
  <motion.div
    whileHover={{
      y: -4,
      scale: 1.05,
    }}
    transition={{
      type: "spring",
      stiffness: 300,
      damping: 15,
    }}
    className={`
      px-4 py-2
      rounded-full
      backdrop-blur-md
      text-sm
      font-medium
      transition-all
      duration-300
      cursor-pointer
      ${theme === 'dark' 
        ? 'bg-white/[0.03] border border-white/10 text-white/80 hover:bg-gradient-to-r hover:from-forest hover:to-mint hover:text-white hover:border-mint/45 hover:shadow-[0_4px_15px_rgba(139,195,74,0.35)]'
        : 'bg-white/60 border border-green-100 text-gray-700 hover:bg-gradient-to-r hover:from-[#2E7D32] hover:to-[#8BC34A] hover:text-white hover:border-green-400 hover:shadow-lg'
      }
    `}
  >
    {text}
  </motion.div>
);

export default function MissionVision({ theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <section id="sustainability" className={`relative py-28 overflow-hidden transition-colors duration-500 ${
      isDark ? 'bg-[#08120A]' : 'bg-gradient-to-b from-white to-[#F5F1E8]/40'
    }`}>

      {/* Background Glow */}
      <div className={`absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
        isDark ? 'bg-forest/5' : 'bg-green-200/20'
      }`} />
      <div className={`absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
        isDark ? 'bg-mint/5' : 'bg-green-300/20'
      }`} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-20">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider ${
            isDark 
              ? 'bg-forest/10 border border-forest/20 text-mint' 
              : 'bg-green-50 border border-green-100 text-green-700'
          }`}>
            🌱 Corporate Philosophy
          </span>

          <h2 className={`mt-6 text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Mission & Vision
          </h2>

          <p className={`mt-6 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-[#A0A0A0]' : 'text-gray-600'
          }`}>
            Building a sustainable future through responsible manufacturing,
            innovation, and environmentally conscious packaging solutions.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -8,
              boxShadow: isDark ? '0 20px 50px rgba(0,0,0,0.5), 0 0 25px rgba(139,195,74,0.15)' : '0 20px 50px rgba(46,125,50,0.15)',
              borderColor: isDark ? 'rgba(139,195,74,0.25)' : 'rgba(74,222,128,0.4)',
            }}
            transition={{ duration: 0.5 }}
            className={`
              group
              rounded-[28px]
              p-8 lg:p-10
              border
              backdrop-blur-xl
              transition-all
              duration-500
              ${isDark 
                ? 'bg-white/[0.01] border-white/5 shadow-2xl' 
                : 'bg-white/70 border-green-100 shadow-lg'
              }
            `}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all duration-300 group-hover:scale-110 ${
                isDark ? 'bg-white/[0.04] border border-white/5 text-mint' : 'bg-green-100 text-xl'
              }`}>
                🌱
              </div>

              <div>
                <p className={`text-xs uppercase tracking-[0.2em] font-semibold ${
                  isDark ? 'text-mint' : 'text-green-700'
                }`}>
                  Our Mission
                </p>

                <h3 className={`text-xl sm:text-2xl font-display font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Driving Eco-Friendly Change
                </h3>
              </div>
            </div>

            <p className={`leading-relaxed text-sm sm:text-base ${
              isDark ? 'text-[#A0A0A0] group-hover:text-white/95' : 'text-gray-600'
            } transition-colors duration-300`}>
              Improving lives through sustainable manufacturing,
              responsible resource management, and eco-friendly
              packaging solutions that help eliminate single-use plastics.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              {missionTags.map((tag, index) => (
                <Tag key={index} text={tag} theme={theme} />
              ))}
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -8,
              boxShadow: isDark ? '0 20px 50px rgba(0,0,0,0.5), 0 0 25px rgba(139,195,74,0.15)' : '0 20px 50px rgba(46,125,50,0.15)',
              borderColor: isDark ? 'rgba(139,195,74,0.25)' : 'rgba(74,222,128,0.4)',
            }}
            transition={{ duration: 0.5 }}
            className={`
              group
              rounded-[28px]
              p-8 lg:p-10
              border
              backdrop-blur-xl
              transition-all
              duration-500
              ${isDark 
                ? 'bg-white/[0.01] border-white/5 shadow-2xl' 
                : 'bg-white/70 border-green-100 shadow-lg'
              }
            `}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all duration-300 group-hover:scale-110 ${
                isDark ? 'bg-white/[0.04] border border-white/5 text-mint' : 'bg-green-100 text-xl'
              }`}>
                👁️
              </div>

              <div>
                <p className={`text-xs uppercase tracking-[0.2em] font-semibold ${
                  isDark ? 'text-mint' : 'text-green-700'
                }`}>
                  Our Vision
                </p>

                <h3 className={`text-xl sm:text-2xl font-display font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Protecting Our Planet & Future
                </h3>
              </div>
            </div>

            <p className={`leading-relaxed text-sm sm:text-base ${
              isDark ? 'text-[#A0A0A0] group-hover:text-white/95' : 'text-gray-600'
            } transition-colors duration-300`}>
              Creating a future where sustainable packaging becomes the
              standard through innovation, environmental compliance,
              and continuous improvement.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              {visionTags.map((tag, index) => (
                <Tag key={index} text={tag} theme={theme} />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}