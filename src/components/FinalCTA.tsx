import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto bg-[#121212] rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[50%] -right-[10%] w-[70%] h-[150%] bg-[#3A5A60]/20 blur-[120px] rounded-full"></div>
          <div className="absolute -bottom-[50%] -left-[10%] w-[70%] h-[150%] bg-white/5 blur-[120px] rounded-full"></div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <h2 className="text-5xl md:text-7xl font-display font-semibold text-white mb-6 tracking-tight">
            Let's Build Something That <span className="text-[#3A5A60]">Converts.</span>
          </h2>
          <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
            Ready to transform your digital product? Book a free 30-minute strategy call to discuss your goals.
          </p>
          <button className="bg-white text-black px-10 py-5 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center group">
            Book a Strategy Call
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
