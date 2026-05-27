import React from 'react';

function Products() {
  return (
    <section id="products" className="py-24 bg-beige/20 border-t border-beige px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-forest uppercase tracking-widest">02. Catalogue</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">Our Compostable Range</h2>
          <p className="text-eco-gray text-sm font-medium">Certified high-tensile compostable solutions for bulk distribution.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-[2rem] border border-beige-dark/40 shadow-sm space-y-4 hover:shadow-md transition-all duration-300">
            <div className="h-44 bg-beige rounded-2xl flex items-center justify-center text-3xl">🛍️</div>
            <h3 className="font-display font-bold text-lg text-charcoal">Grocery & Carry Bags</h3>
            <p className="text-eco-gray text-xs leading-relaxed">High-tensile compostable carry bags suited for retail chains, malls, and supermarkets. Custom branding and logo print available.</p>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-beige-dark/40 shadow-sm space-y-4 hover:shadow-md transition-all duration-300">
            <div className="h-44 bg-beige rounded-2xl flex items-center justify-center text-3xl">🗑️</div>
            <h3 className="font-display font-bold text-lg text-charcoal">Garbage Bags</h3>
            <p className="text-eco-gray text-xs leading-relaxed">Sturdy, leak-proof bin liners and garbage bags in various sizes. Standardized for commercial complexes and residential sorting.</p>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-beige-dark/40 shadow-sm space-y-4 hover:shadow-md transition-all duration-300">
            <div className="h-44 bg-beige rounded-2xl flex items-center justify-center text-3xl">🎞️</div>
            <h3 className="font-display font-bold text-lg text-charcoal">Industrial & Packing Films</h3>
            <p className="text-eco-gray text-xs leading-relaxed">High-performance wrapping and packing films with excellent elasticity and oxygen barriers for industrial logistics.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Products;
