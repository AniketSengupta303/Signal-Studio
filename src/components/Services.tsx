import React from 'react';
import { motion } from 'motion/react';
import { Search, Users, GitMerge, LayoutTemplate, CheckCircle2 } from 'lucide-react';

export default function Services() {
  return (
    <section id="how-it-works" className="py-24 bg-white text-gray-900 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-600 text-xs font-semibold mb-6">
              How It Works
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-medium mb-6 text-gray-900 tracking-tight leading-tight">
              A proven process for<br/>product success
            </h2>
            <p className="text-lg text-gray-500">
              We transform complex challenges into intuitive, high-converting experiences through a structured, data-driven approach.
            </p>
          </motion.div>
        </div>
        
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Card 1: Discovery & Audit */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-7 bg-gray-50 border border-gray-200 rounded-2xl p-8 relative overflow-hidden group flex flex-col min-h-[360px]"
          >
            <div className="flex-grow relative flex items-center justify-center mb-8">
              <div className="w-full max-w-sm bg-white border border-gray-200 rounded-xl shadow-sm p-4 relative z-10">
                <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Search className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-semibold text-gray-700">UX Audit Report</span>
                  </div>
                  <span className="text-[10px] font-medium bg-red-50 text-red-600 px-2 py-1 rounded-full">3 Critical Issues</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center border border-red-100">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="h-2 w-full bg-gray-100 rounded-full mb-1.5">
                        <div className="h-full w-[85%] bg-red-400 rounded-full"></div>
                      </div>
                      <div className="h-1.5 w-24 bg-gray-100 rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-orange-50 flex items-center justify-center border border-orange-100">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="h-2 w-full bg-gray-100 rounded-full mb-1.5">
                        <div className="h-full w-[60%] bg-orange-400 rounded-full"></div>
                      </div>
                      <div className="h-1.5 w-32 bg-gray-100 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative background elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
            </div>
            
            <div className="relative z-10 mt-auto">
              <div className="text-xs font-bold text-blue-600 mb-2 tracking-wider">01</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Discovery & Audit</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                We dive deep into your product to identify friction points, analyze user drop-offs, and uncover hidden opportunities for growth.
              </p>
            </div>
          </motion.div>

          {/* Card 2: User Research */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-5 bg-gray-50 border border-gray-200 rounded-2xl p-8 relative overflow-hidden group flex flex-col min-h-[360px]"
          >
            <div className="flex-grow relative flex items-center justify-center mb-8">
              <div className="relative w-48 h-48">
                {/* Center node */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white border border-gray-200 rounded-full shadow-sm flex items-center justify-center z-20">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                
                {/* Orbiting nodes */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-white border border-gray-200 rounded-full shadow-sm flex items-center justify-center z-10">
                  <img src="https://picsum.photos/seed/user1/32/32" className="w-full h-full rounded-full" alt="User" referrerPolicy="no-referrer" />
                </div>
                <div className="absolute bottom-4 right-2 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-sm flex items-center justify-center z-10">
                  <img src="https://picsum.photos/seed/user2/40/40" className="w-full h-full rounded-full" alt="User" referrerPolicy="no-referrer" />
                </div>
                <div className="absolute bottom-8 left-0 w-6 h-6 bg-white border border-gray-200 rounded-full shadow-sm flex items-center justify-center z-10">
                  <img src="https://picsum.photos/seed/user3/24/24" className="w-full h-full rounded-full" alt="User" referrerPolicy="no-referrer" />
                </div>
                
                {/* Dashed orbit rings */}
                <div className="absolute inset-4 border border-dashed border-gray-300 rounded-full z-0"></div>
                <div className="absolute inset-0 border border-dashed border-gray-200 rounded-full z-0"></div>
              </div>
            </div>
            
            <div className="relative z-10 mt-auto">
              <div className="text-xs font-bold text-blue-600 mb-2 tracking-wider">02</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">User Research</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Understanding your users' core needs, behaviors, and pain points to inform every design decision we make.
              </p>
            </div>
          </motion.div>

          {/* Card 3: UX Architecture */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-4 bg-gray-50 border border-gray-200 rounded-2xl p-8 relative overflow-hidden group flex flex-col min-h-[320px]"
          >
            <div className="flex-grow relative flex items-center justify-center mb-8">
              <div className="flex flex-col items-center gap-3 w-full">
                <div className="w-24 h-8 bg-white border border-gray-200 rounded shadow-sm flex items-center justify-center">
                  <div className="w-12 h-1.5 bg-gray-200 rounded-full"></div>
                </div>
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="w-48 border-t border-gray-300 relative">
                  <div className="absolute top-0 left-0 w-px h-4 bg-gray-300"></div>
                  <div className="absolute top-0 left-1/2 w-px h-4 bg-gray-300 -translate-x-1/2"></div>
                  <div className="absolute top-0 right-0 w-px h-4 bg-gray-300"></div>
                </div>
                <div className="flex justify-between w-48 mt-4">
                  <div className="w-12 h-8 bg-white border border-blue-200 rounded shadow-sm flex items-center justify-center">
                    <div className="w-6 h-1.5 bg-blue-200 rounded-full"></div>
                  </div>
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded shadow-sm flex items-center justify-center">
                    <div className="w-6 h-1.5 bg-gray-200 rounded-full"></div>
                  </div>
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded shadow-sm flex items-center justify-center">
                    <div className="w-6 h-1.5 bg-gray-200 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 mt-auto">
              <div className="text-xs font-bold text-blue-600 mb-2 tracking-wider">03</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">UX Architecture</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Mapping out intuitive user journeys and scalable information architecture.
              </p>
            </div>
          </motion.div>

          {/* Card 4: UI Design */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-4 bg-gray-50 border border-gray-200 rounded-2xl p-8 relative overflow-hidden group flex flex-col min-h-[320px]"
          >
            <div className="flex-grow relative flex items-center justify-center mb-8">
              <div className="relative w-full h-32">
                <div className="absolute top-2 left-4 w-32 h-10 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center px-3 z-10">
                  <div className="w-4 h-4 rounded-full bg-gray-200 mr-2"></div>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full"></div>
                </div>
                <div className="absolute top-10 right-4 w-24 h-8 bg-blue-600 rounded-md shadow-md flex items-center justify-center z-20">
                  <div className="w-10 h-1.5 bg-white/50 rounded-full"></div>
                </div>
                <div className="absolute bottom-2 left-8 w-36 h-12 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-between px-3 z-10">
                  <div className="w-16 h-2 bg-gray-200 rounded-full"></div>
                  <div className="w-6 h-4 bg-green-100 rounded flex items-center justify-center">
                    <div className="w-3 h-1 bg-green-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 mt-auto">
              <div className="text-xs font-bold text-blue-600 mb-2 tracking-wider">04</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">UI Design</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Crafting pixel-perfect, accessible interfaces that elevate your brand and build trust.
              </p>
            </div>
          </motion.div>

          {/* Card 5: Testing & Handoff */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="md:col-span-4 bg-gray-50 border border-gray-200 rounded-2xl p-8 relative overflow-hidden group flex flex-col min-h-[320px]"
          >
            <div className="flex-grow relative flex items-center justify-center mb-8">
              <div className="w-full max-w-[180px] bg-gray-900 rounded-lg shadow-md p-3 relative overflow-hidden">
                <div className="flex gap-1.5 mb-3">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-1.5">
                  <div className="w-3/4 h-1.5 bg-gray-700 rounded-full"></div>
                  <div className="w-1/2 h-1.5 bg-blue-400 rounded-full ml-4"></div>
                  <div className="w-2/3 h-1.5 bg-purple-400 rounded-full ml-4"></div>
                  <div className="w-1/3 h-1.5 bg-gray-700 rounded-full"></div>
                </div>
                
                <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-green-500 rounded-full border-4 border-gray-50 flex items-center justify-center shadow-lg">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
            
            <div className="relative z-10 mt-auto">
              <div className="text-xs font-bold text-blue-600 mb-2 tracking-wider">05</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Testing & Handoff</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Validating designs with real users and delivering comprehensive specs for seamless development.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
