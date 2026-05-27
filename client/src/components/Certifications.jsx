import React from 'react';

function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-beige/20 border-t border-beige px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-forest uppercase tracking-widest">04. Quality Compliance</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">Certifications & Standards</h2>
          <p className="text-eco-gray text-sm font-medium">Full compliance verification to secure your local regulatory authorizations.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-[2rem] border border-beige-dark/50 text-center space-y-4">
            <div className="w-14 h-14 bg-forest/5 text-forest rounded-full flex items-center justify-center text-xl font-bold mx-auto">CPCB</div>
            <h3 className="font-display font-bold text-base text-charcoal">Central Pollution Control Board</h3>
            <p className="text-eco-gray text-xs leading-relaxed">Fully authorized and registered with the Central and State Pollution Control Boards for lawful distribution.</p>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border border-beige-dark/50 text-center space-y-4">
            <div className="w-14 h-14 bg-forest/5 text-forest rounded-full flex items-center justify-center text-xl font-bold mx-auto">ISO</div>
            <h3 className="font-display font-bold text-base text-charcoal">ISO 17088 Certified</h3>
            <p className="text-eco-gray text-xs leading-relaxed">Meets the global standard specifications for compostable plastics and bio-based packaging items.</p>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border border-beige-dark/50 text-center space-y-4">
            <div className="w-14 h-14 bg-forest/5 text-forest rounded-full flex items-center justify-center text-xl font-bold mx-auto">EPR</div>
            <h3 className="font-display font-bold text-base text-charcoal">Extended Producer Responsibility</h3>
            <p className="text-eco-gray text-xs leading-relaxed">Providing absolute documentation support to corporate logistics to easily fulfill regional recycling credits.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
