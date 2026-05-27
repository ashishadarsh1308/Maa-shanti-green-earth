import { Link } from 'react-router-dom';
import EarthImage from "/src/assets/earth-sustainability.png";

export default function AboutUs() {
  return (
    <section className="relative overflow-hidden bg-[#08120A]">

      {/* Hero -> About Fade */}
      <div
        className="
          absolute
          top-0
          left-0
          w-full
          h-40
          z-30
          pointer-events-none
          bg-gradient-to-b
          from-white
          via-white/70
          to-transparent
        "
      />

      {/* Ambient Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#8BC34A]/10 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#2E7D32]/20 blur-[150px] rounded-full" />

      <div className="relative z-10">

        {/* Desktop Layout */}
        <div className="hidden lg:block relative h-[950px]">

          {/* Giant Typography */}
          <h2
            className="
              absolute
              left-1/2
              top-[28%]
              -translate-x-1/2
              text-[18vw]
              font-black
              uppercase
              text-white
              leading-[0.85]
              z-10
              pointer-events-none
              select-none
            "
          >
            ABOUT
            <br />
            US
          </h2>

          {/* Earth Image */}
          <div
            className="
              absolute
              left-[60%]
              top-[40%]
              -translate-x-1/2
              z-20
              w-[60vw]
              max-w-[1100px]
            "
          >
            <img
              src={EarthImage}
              alt="Earth Sustainability"
              className="
                w-full
                object-contain
                drop-shadow-[0_0_80px_rgba(139,195,74,0.45)]
              "
            />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden px-6 pt-24">

          <h2
            className="
              text-center
              text-[18vw]
              font-black
              uppercase
              text-white
              leading-none
            "
          >
            ABOUT
            <br />
            US
          </h2>

          <div className="mt-6 flex justify-center">
            <img
              src={EarthImage}
              alt="Earth Sustainability"
              className="
                w-full
                max-w-md
                object-contain
                drop-shadow-[0_0_40px_rgba(139,195,74,0.45)]
              "
            />
          </div>
        </div>

        {/* Shared Content */}
        <div className="relative z-30 max-w-5xl mx-auto px-6 pb-24 lg:-mt-10">

          <div className="text-center">

            <span
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-[#8BC34A]/20
                bg-[#8BC34A]/10
                px-5
                py-2
                text-sm
                font-medium
                text-[#8BC34A]
              "
            >
              🌱 ABOUT MAA SHANTI GREEN EARTH
            </span>

            <h3
              className="
                mt-8
                text-4xl
                md:text-6xl
                font-black
                text-white
                leading-tight
              "
            >
              Building a Greener Future
            </h3>

            <p
              className="
                mt-8
                text-lg
                md:text-xl
                text-gray-300
                leading-relaxed
                max-w-3xl
                mx-auto
              "
            >
              Maa Shanti Green Earth Pvt. Ltd. is committed to replacing
              harmful single-use plastics with sustainable compostable
              alternatives that help protect our environment and future
              generations.
            </p>

            <p
              className="
                mt-6
                text-base
                md:text-lg
                text-gray-400
                leading-relaxed
                max-w-3xl
                mx-auto
              "
            >
              We manufacturing Sector especially for
              compostable bags of different size, Carry Bags, Garbage Bags, Mono
              layer films for packing (20 -150 microns) also we
              have colour option such as Milky White (Standard)/
              Blue/ Green/ Yellow/ Pink/ Red/ Black/ Orange/
              Purple.
            </p>

            {/* Stats */}
            <div
              className="
                mt-16
                grid
                grid-cols-2
                lg:grid-cols-4
                gap-5
              "
            >
              {[
                ["180 Days", "Biodegradation"],
                ["0%", "Toxic Residue"],
                ["100%", "Compliance"],
                ["75kg/hr", "Capacity"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    backdrop-blur-xl
                    p-6
                    hover:border-[#8BC34A]/40
                    hover:bg-[#2E7D32]/20
                    transition-all
                    duration-300
                  "
                >
                  <div className="text-2xl md:text-3xl font-black text-[#8BC34A]">
                    {value}
                  </div>

                  <div className="mt-2 text-sm text-gray-400">
                    {label}
                  </div>
                </div>
              ))}
            </div>

          </div>
          <p
            className="
                mt-6
                text-base
                md:text-lg
                text-gray-400
                leading-relaxed
                max-w-3xl
                mx-auto
              "
          >
            Central And State governments of India have also
            taken major steps to reduce Single use plastic. Group of Scientists are working for making
            Biodegradable polymers
          </p>

          {/* Call to Action: Learn More */}
          <div className="mt-12 text-center">
            <Link
              to="/aboutusdetail"
              className="
                inline-flex
                items-center
                gap-3
                px-8
                py-4
                rounded-full
                bg-gradient-to-r
                from-[#8BC34A]
                to-[#2E7D32]
                text-white
                font-semibold
                text-base
                md:text-lg
                shadow-[0_4px_20px_rgba(139,195,74,0.3)]
                hover:shadow-[0_6px_25px_rgba(139,195,74,0.5)]
                hover:scale-105
                transition-all
                duration-300
                group
              "
            >
              <span>Know More About Us in Detail</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}