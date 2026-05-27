import React from 'react';

function Contact() {
  return (
    <section id="contact" className="py-24 bg-beige/25 border-t border-beige px-6">
      <div className="max-w-4xl mx-auto bg-white border border-beige p-8 sm:p-12 rounded-[2.5rem] shadow-sm space-y-8 text-center">
        <div className="space-y-3">
          <span className="text-xs font-bold text-forest uppercase tracking-widest">06. Get In Touch</span>
          <h2 className="font-display font-bold text-3xl">Partner With Us Today</h2>
          <p className="text-eco-gray text-sm font-medium">Send us your custom parameters and let our experts secure your eco transition.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm font-semibold text-charcoal">
          <div className="flex items-center gap-2">
            <span className="text-lg">📧</span> info@maashantigreenearth.com
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">📞</span> +91 98765 43210
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">📍</span> Patna, Bihar, India
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
