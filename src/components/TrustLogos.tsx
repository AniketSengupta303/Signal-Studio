import React from 'react';

export default function TrustLogos() {
  return (
    <section className="py-12 border-y border-black/5 bg-white/50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-black/40 mb-8">
          Delivering outcomes for ambitious teams
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
          {['Acme Corp', 'GlobalTech', 'Nexus', 'Vertex', 'Quantum'].map((logo, i) => (
            <div key={i} className="text-xl font-display font-bold text-black/80">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
