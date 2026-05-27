import React from 'react';
import heroBg from '../assets/hero1.png';

function Hero({ setIsQuoteOpen }) {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[750px] w-full flex items-center justify-start overflow-hidden bg-black pt-16"
    >
      {/* Background Image: Full Viewport Cover */}
      <img
        src={heroBg}
        alt="Maa Shanti Green Earth Compostable Products"
        className="absolute inset-0 w-full h-full object-cover object-center md:object-right z-0 animate-fade-in"
      />

      {/* Subtle left-side dark gradient overlay to make text highly readable */}
      <div className="absolute inset-y-0 left-0 w-full md:w-3/5 bg-gradient-to-r from-black/90 via-black/55 to-transparent z-10 pointer-events-none" />

      {/* Overall soft overlay to integrate the full scene */}
      <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none" />

      {/* Bottom screen blend gradient */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/40 to-transparent z-15 pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col justify-center h-full pt-16">
        <div className="max-w-xl sm:max-w-2xl space-y-6 text-left">
          {/* Eco-Friendly Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8BC34A]/10 border border-[#8BC34A]/25 text-[#8BC34A] text-xs font-semibold tracking-wide uppercase select-none animate-fade-in-down">
            <span className="w-2 h-2 rounded-full bg-[#8BC34A] animate-pulse" />
            India's Trusted Manufacturer
          </div>

          {/* Main Split Heading */}
          <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl text-white leading-[0.98] tracking-tight uppercase select-none flex flex-col items-start gap-1">
            <span>Choose</span>
            <span className="relative inline-block bg-gradient-to-r from-[#8BC34A] via-[#66BB6A] to-[#2E7D32] bg-clip-text text-transparent pl-1 font-black">
              Green
              {/* Eco Leaf Sprout sprouting from the N */}
              <svg
                className="absolute -top-6 -right-9 sm:-top-7 sm:-right-10 w-12 h-12 sm:w-16 sm:h-16 select-none pointer-events-none drop-shadow-[0_4px_12px_rgba(46,125,50,0.35)]"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Sprout stem */}
                <path
                  d="M32 75C40 48 54 36 67 30"
                  stroke="#8BC34A"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                {/* Left Leaf (Mint Green) */}
                <path
                  d="M67 30C54 12 34 8 28 22C25 37 44 42 67 30Z"
                  fill="#8BC34A"
                  stroke="#2E7D32"
                  strokeWidth="2.5"
                />
                {/* Right Leaf (Forest Green) */}
                <path
                  d="M67 30C82 18 92 26 87 38C79 48 69 40 67 30Z"
                  fill="#2E7D32"
                  stroke="#8BC34A"
                  strokeWidth="2.5"
                />
              </svg>
            </span>
          </h1>

          {/* Sub Heading */}
          <p className="max-w-lg text-sm sm:text-base text-white/80 font-medium leading-relaxed">
            Premium Compostable Bags for a Cleaner, Greener Tomorrow.
          </p>

          {/* Certification Badges Grid */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-6 sm:gap-8 pt-4">
            {/* Badge 1 */}
            <div className="flex flex-col items-start text-left group">
              <div className="w-12 h-12 rounded-full border border-[#8BC34A]/25 flex items-center justify-center bg-white/5 backdrop-blur-md shadow-[0_0_15px_rgba(139,195,74,0.1)] hover:border-[#8BC34A] hover:shadow-[0_0_20px_rgba(139,195,74,0.25)] transition-all duration-300">
                <svg className="w-5.5 h-5.5 text-[#8BC34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-white text-[10px] font-semibold tracking-wider mt-2.5 uppercase leading-tight">
                100%<br />Compostable
              </span>
            </div>

            {/* Badge 2 */}
            <div className="flex flex-col items-start text-left group">
              <div className="w-12 h-12 rounded-full border border-[#8BC34A]/25 flex items-center justify-center bg-white/5 backdrop-blur-md shadow-[0_0_15px_rgba(139,195,74,0.1)] hover:border-[#8BC34A] hover:shadow-[0_0_20px_rgba(139,195,74,0.25)] transition-all duration-300">
                <svg className="w-5.5 h-5.5 text-[#8BC34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-white text-[10px] font-semibold tracking-wider mt-2.5 uppercase leading-tight">
                CPCB<br />Approved
              </span>
            </div>

            {/* Badge 3 */}
            <div className="flex flex-col items-start text-left group">
              <div className="w-12 h-12 rounded-full border border-[#8BC34A]/25 flex items-center justify-center bg-white/5 backdrop-blur-md shadow-[0_0_15px_rgba(139,195,74,0.1)] hover:border-[#8BC34A] hover:shadow-[0_0_20px_rgba(139,195,74,0.25)] transition-all duration-300">
                <svg className="w-5.5 h-5.5 text-[#8BC34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <span className="text-white text-[10px] font-semibold tracking-wider mt-2.5 uppercase leading-tight">
                Made From<br />Corn Starch
              </span>
            </div>

            {/* Badge 4 */}
            <div className="flex flex-col items-start text-left group">
              <div className="w-12 h-12 rounded-full border border-[#8BC34A]/25 flex items-center justify-center bg-white/5 backdrop-blur-md shadow-[0_0_15px_rgba(139,195,74,0.1)] hover:border-[#8BC34A] hover:shadow-[0_0_20px_rgba(139,195,74,0.25)] transition-all duration-300">
                <svg className="w-5.5 h-5.5 text-[#8BC34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <span className="text-white text-[10px] font-semibold tracking-wider mt-2.5 uppercase leading-tight">
                Eco-Friendly<br />Packaging
              </span>
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="pt-6 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="px-8 py-4 rounded-full text-xs font-bold tracking-wider uppercase text-white bg-gradient-to-r from-[#8BC34A] to-[#2E7D32] hover:from-[#9CCC65] hover:to-[#388E3C] transition-all duration-300 shadow-[0_8px_30px_rgba(46,125,50,0.2)] hover:shadow-[0_12px_40px_rgba(139,195,74,0.4)] hover:scale-[1.03] active:scale-[0.98] flex items-center gap-3 group"
            >
              Explore Products
              <span className="w-5.5 h-5.5 rounded-full bg-white text-forest flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </a>

            <button
              onClick={() => setIsQuoteOpen(true)}
              className="px-8 py-4 rounded-full text-xs font-bold tracking-wider uppercase text-white border border-white/25 hover:border-white/50 bg-white/5 hover:bg-white/10 active:scale-[0.98] transition-all duration-300"
            >
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
