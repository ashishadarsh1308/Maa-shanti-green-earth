import React from 'react';

function Manufacturing() {
  return (
    <section id="manufacturing" className="py-24 border-t border-beige px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="text-xs font-bold text-forest uppercase tracking-widest">05. Factory Power</span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl">State-of-the-Art Facilities</h2>
        <p className="text-eco-gray text-sm font-medium">Equipped with cutting-edge multi-layer extrusion blowing lines and testing labs.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="h-64 sm:h-80 bg-beige rounded-[2rem] flex items-center justify-center text-4xl border border-beige-dark/45 select-none">
          🏭 High Capacity Machinery
        </div>
        <div className="space-y-6">
          <h3 className="font-display font-bold text-2xl text-charcoal">Robust bulk manufacturing capabilities for national retail brands.</h3>
          <p className="text-eco-gray text-sm leading-relaxed">
            Our advanced production plants house fully automated flexographic printing lines, heat-cutting seal divisions, and dynamic quality assurance departments. Each batch undergoes rigorous testing to verify elasticity, absolute leak protection, and rapid disintegration performance.
          </p>
          <ul className="space-y-3 text-sm font-semibold text-charcoal">
            <li className="flex items-center gap-2">
              <span className="text-forest">✓</span> 100% Food-grade water-based ink custom branding
            </li>
            <li className="flex items-center gap-2">
              <span className="text-forest">✓</span> Custom micron ranges from 15μm to 100μm+
            </li>
            <li className="flex items-center gap-2">
              <span className="text-forest">✓</span> Heavy-duty weight capacities (up to 20kg per bag)
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Manufacturing;
