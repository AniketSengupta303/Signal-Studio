import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 bg-black/5 rounded-full px-3 py-1 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#3A5A60]"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-black/70">Strategic UX for ambitious digital products</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-semibold leading-[1.1] tracking-tight mb-6">
            We design digital products that <span className="text-[#3A5A60]">convert</span> and scale.
          </h1>
          
          <p className="text-xl text-black/60 mb-10 max-w-2xl leading-relaxed">
            Stop losing users to poor UX. We partner with founders to build intuitive, high-converting interfaces that turn visitors into loyal customers.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-[#121212] text-white px-8 py-4 rounded-full text-base font-medium hover:bg-black/80 transition-colors flex items-center group">
              Book a Strategy Call
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full text-base font-medium text-black/70 hover:text-black hover:bg-black/5 transition-colors">
              View our work
            </button>
          </div>
          
          <div className="mt-12 flex items-center space-x-4 text-sm font-medium text-black/50">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#F7F7F5] bg-gray-200 overflow-hidden">
                  <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <p>Trusted by 40+ startups & enterprise teams</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
