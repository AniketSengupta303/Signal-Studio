import React from 'react';
import { motion } from 'motion/react';
import { Layout, MousePointer2, Smartphone } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-blue-500 text-blue-500 text-xs font-semibold mb-6">
              How It Works
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-6 text-gray-900 tracking-tight">
              Get Clear Answers<br/>In 3 Simple Steps
            </h2>
            <p className="text-lg text-gray-500">
              From data to clarity—uncover insights, take<br/>action, and grow smarter in three simple steps.
            </p>
          </motion.div>
        </div>
        
        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col overflow-hidden relative"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Connect your product</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Integrate in minutes with your existing stack—no engineering lift required.</p>
            </div>
            
            <div className="relative h-56 mt-8 flex items-end justify-center -mx-8 -mb-8 pointer-events-none">
              {/* Concentric circles */}
              <div className="absolute bottom-[-40%] w-[180%] aspect-square rounded-full border border-blue-50"></div>
              <div className="absolute bottom-[-20%] w-[130%] aspect-square rounded-full border border-blue-100"></div>
              <div className="absolute bottom-[0%] w-[80%] aspect-square rounded-full border border-blue-200"></div>
              
              {/* Floating icons */}
              <div className="absolute top-8 left-8 w-12 h-12 bg-white rounded-2xl shadow-md border border-gray-50 flex items-center justify-center rotate-[-12deg]">
                <div className="w-6 h-6 bg-gray-900 rounded-sm transform rotate-45"></div>
              </div>
              <div className="absolute top-16 right-8 w-12 h-12 bg-white rounded-2xl shadow-md border border-gray-50 flex items-center justify-center rotate-[8deg]">
                <div className="w-6 h-6 bg-orange-500 rounded-sm rounded-tr-xl"></div>
              </div>
              <div className="absolute bottom-8 left-6 w-10 h-10 bg-white rounded-xl shadow-md border border-gray-50 flex items-center justify-center rotate-[-8deg]">
                <div className="w-5 h-5 bg-blue-400 rounded-sm rounded-bl-xl"></div>
              </div>
              <div className="absolute bottom-12 right-6 w-10 h-10 bg-white rounded-xl shadow-md border border-gray-50 flex items-center justify-center rotate-[12deg]">
                <div className="w-5 h-5 bg-indigo-600 rounded-full"></div>
              </div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-14 h-14 bg-white rounded-2xl shadow-lg border border-blue-100 flex items-center justify-center z-10">
                <div className="w-6 h-6 bg-blue-500 rounded-sm flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col overflow-hidden relative"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Track User Behavior</h3>
              <p className="text-gray-500 text-sm leading-relaxed">See what's used, what's dropped, and what keeps users engaged.</p>
            </div>
            
            <div className="relative h-56 mt-8 flex items-end justify-center -mx-8 -mb-8 pointer-events-none">
              {/* Floating pills */}
              <div className="absolute top-8 left-4 bg-white text-[10px] font-medium px-3 py-1.5 rounded-full shadow-md border border-gray-50 rotate-[-6deg] text-gray-600 flex items-center">
                Low Engagement <span className="ml-2 bg-red-100 text-red-500 px-1.5 py-0.5 rounded-full text-[8px]">↓ 8%</span>
              </div>
              <div className="absolute top-14 right-4 bg-white text-[10px] font-medium px-3 py-1.5 rounded-full shadow-md border border-gray-50 rotate-[4deg] text-gray-600 flex items-center">
                High Engagement <span className="ml-2 bg-blue-100 text-blue-500 px-1.5 py-0.5 rounded-full text-[8px]">↑ 12%</span>
              </div>
              
              {/* Gauge */}
              <div className="w-64 h-32 bg-gradient-to-t from-blue-100 to-blue-50 rounded-t-full relative overflow-hidden flex items-end justify-center border-t border-x border-blue-200">
                {/* Gauge segments */}
                <div className="absolute inset-0 rounded-t-full border-[16px] border-blue-200 opacity-50"></div>
                <div className="absolute inset-0 rounded-t-full border-[16px] border-blue-400" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}></div>
                <div className="absolute inset-0 rounded-t-full border-[16px] border-blue-500" style={{ clipPath: 'polygon(50% 0, 75% 0, 75% 100%, 50% 100%)' }}></div>
                
                <div className="w-48 h-24 bg-blue-500 rounded-t-full relative flex items-end justify-center pb-2 shadow-inner">
                   {/* Needle */}
                   <div className="absolute bottom-0 left-1/2 w-1 h-16 bg-white origin-bottom rotate-[30deg] rounded-t-full shadow-sm"></div>
                   <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col overflow-hidden relative"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Turn Insights Into Action</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Get clear, actionable recommendations to boost retention and grow MRR.</p>
            </div>
            
            <div className="relative h-56 mt-8 flex items-end justify-center -mx-8 -mb-8 pointer-events-none">
              {/* Floating pills coming out */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white text-[10px] font-medium px-4 py-1.5 rounded-full shadow-sm border border-blue-200 text-blue-500 border-dashed z-0">
                Insights
              </div>
              <div className="absolute top-16 left-8 bg-blue-500 text-[10px] font-medium px-3 py-1.5 rounded-full shadow-md text-white rotate-[-10deg] z-20 flex items-center">
                <div className="w-3 h-3 bg-white/20 rounded-full mr-1.5 flex items-center justify-center"><div className="w-1 h-1 bg-white rounded-full"></div></div>
                Action
              </div>
              <div className="absolute top-20 right-6 bg-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-md border border-gray-50 rotate-[8deg] text-gray-800 z-20 flex items-center">
                <span className="text-gray-400 font-normal mr-1">MRR</span> $30,982 <span className="ml-1 text-blue-500 bg-blue-50 px-1.5 py-0.5 rounded-full text-[8px]">↑12%</span>
              </div>
              <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-white text-[9px] font-medium px-3 py-1 rounded-full shadow-sm border border-gray-100 text-gray-600 rotate-[2deg] z-10">
                Fix churn spike
              </div>
              
              {/* Envelope */}
              <div className="relative w-72 h-36 z-10">
                {/* Envelope back */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gray-100 rounded-b-xl"></div>
                {/* Envelope flap open */}
                <svg className="absolute top-0 inset-x-0 w-full h-20 text-gray-50 drop-shadow-sm" viewBox="0 0 100 50" preserveAspectRatio="none">
                  <polygon points="0,50 50,0 100,50" fill="currentColor" />
                </svg>
                {/* Envelope front */}
                <svg className="absolute bottom-0 inset-x-0 w-full h-24 text-white drop-shadow-md" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polygon points="0,0 50,50 100,0 100,100 0,100" fill="currentColor" />
                  <polygon points="0,0 50,50 0,100" fill="rgba(0,0,0,0.01)" />
                  <polygon points="100,0 50,50 100,100" fill="rgba(0,0,0,0.01)" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
