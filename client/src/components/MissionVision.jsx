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

const Tag = ({ text }) => (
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
    className="
      px-4 py-2
      rounded-full
      bg-white/60
      backdrop-blur-md
      border border-green-100
      text-sm
      font-medium
      text-gray-700
      hover:bg-gradient-to-r
      hover:from-[#2E7D32]
      hover:to-[#8BC34A]
      hover:text-white
      hover:border-green-400
      hover:shadow-lg
      transition-all
      duration-300
      cursor-pointer
    "
  >
    {text}
  </motion.div>
);

export default function MissionVision() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-white to-[#F5F1E8]/40">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-200/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-300/20 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-semibold">
            🌱 Corporate Philosophy
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-gray-900">
            Mission & Vision
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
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
            whileHover={{ y: -8 }}
            transition={{ duration: 0.5 }}
            className="
              group
              rounded-[28px]
              bg-white/70
              backdrop-blur-xl
              border border-green-100
              p-6 md:p-8
              shadow-lg
              hover:shadow-[0_20px_50px_rgba(46,125,50,0.15)]
              hover:border-green-300
              transition-all
              duration-500
            "
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-xl">
                🌱
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-green-700 font-semibold">
                  Our Mission
                </p>

                <h3 className="text-2xl font-bold text-gray-900">
                  Driving Eco-Friendly Change
                </h3>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Improving lives through sustainable manufacturing,
              responsible resource management, and eco-friendly
              packaging solutions that help eliminate single-use plastics.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              {missionTags.map((tag, index) => (
                <Tag key={index} text={tag} />
              ))}
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.5 }}
            className="
              group
              rounded-[28px]
              bg-white/70
              backdrop-blur-xl
              border border-green-100
              p-6 md:p-8
              shadow-lg
              hover:shadow-[0_20px_50px_rgba(46,125,50,0.15)]
              hover:border-green-300
              transition-all
              duration-500
            "
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-xl">
                👁️
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-green-700 font-semibold">
                  Our Vision
                </p>

                <h3 className="text-2xl font-bold text-gray-900">
                  Protecting Our Planet & Future
                </h3>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Creating a future where sustainable packaging becomes the
              standard through innovation, environmental compliance,
              and continuous improvement.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              {visionTags.map((tag, index) => (
                <Tag key={index} text={tag} />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}