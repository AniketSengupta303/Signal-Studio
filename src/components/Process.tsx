import React from 'react';
import { motion } from 'motion/react';

const steps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We dive deep into your business goals, target audience, and current metrics to understand the full picture.'
  },
  {
    num: '02',
    title: 'Define',
    desc: 'We map out user journeys, create wireframes, and establish the strategic foundation for the design.'
  },
  {
    num: '03',
    title: 'Design',
    desc: 'We craft high-fidelity interfaces, focusing on visual hierarchy, typography, and interaction details.'
  },
  {
    num: '04',
    title: 'Deliver',
    desc: 'We hand off production-ready assets and work closely with your developers to ensure pixel-perfect implementation.'
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h2 className="text-4xl font-display font-semibold mb-4">A structured approach to design.</h2>
        <p className="text-lg text-black/60">No guesswork. Just a proven methodology that delivers predictable, high-quality results.</p>
      </div>
      
      <div className="grid md:grid-cols-4 gap-8 relative">
        {/* Connecting line for desktop */}
        <div className="hidden md:block absolute top-8 left-12 right-12 h-px bg-black/10"></div>
        
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative z-10"
          >
            <div className="w-16 h-16 rounded-full bg-white border border-black/10 flex items-center justify-center font-display font-bold text-xl mb-6 shadow-sm">
              {step.num}
            </div>
            <h3 className="text-xl font-display font-semibold mb-3">{step.title}</h3>
            <p className="text-black/60 text-sm leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
