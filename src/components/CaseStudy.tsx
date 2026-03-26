import React from 'react';
import { motion } from 'motion/react';
import { Layers, BarChart3, Shield, Zap, Globe } from 'lucide-react';

export default function CaseStudy() {
  return (
    <section id="work" className="py-24 bg-white text-gray-900 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-display font-medium mb-4 leading-tight">
              Featured<br />client projects
            </h2>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-sm md:text-right"
          >
            <p className="text-sm text-gray-600 leading-relaxed">
              A selection of our recent work, showcasing how we solve complex UX challenges for ambitious brands.
            </p>
          </motion.div>
        </div>
        
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Card 1: Vertex Financial */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-4 bg-gray-50 border border-gray-200 rounded-xl p-6 relative overflow-hidden group flex flex-col min-h-[400px]"
          >
            {/* Purple Glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-purple-500/10 to-transparent opacity-50 pointer-events-none"></div>
            
            {/* Visual Area */}
            <div className="flex-grow relative flex flex-col items-center justify-center mb-8">
              <div className="w-full bg-white border border-gray-200 rounded-md p-4 font-mono text-[10px] text-gray-600 mb-4 relative z-10 shadow-sm">
                <div className="flex space-x-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-red-400"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                </div>
                <p><span className="text-purple-600">const</span> <span className="text-blue-600">vertexTheme</span> = {'{'}</p>
                <p className="pl-4">radius: <span className="text-orange-600">'8px'</span>,</p>
                <p className="pl-4">color: <span className="text-orange-600">'#7C3AED'</span>,</p>
                <p className="pl-4">hover: <span className="text-orange-600">'#6D28D9'</span></p>
                <p>{'}'};</p>
              </div>
              <div className="w-4/5 bg-white border border-gray-200 rounded-md p-3 flex items-center justify-between relative z-10 shadow-md">
                <div className="flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-purple-600" />
                  <span className="text-[10px] font-medium uppercase tracking-wider text-gray-800">Design System</span>
                </div>
                <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.4)]"></div>
              </div>
              
              {/* Decorative crosshairs */}
              <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-gray-300"></div>
              <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-gray-300"></div>
            </div>
            
            {/* Text Area */}
            <div className="relative z-10 mt-auto">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Vertex Financial</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                A comprehensive design system and platform overhaul that increased user retention by 140%.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Lumina Analytics */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-4 bg-gray-50 border border-gray-200 rounded-xl p-6 relative overflow-hidden group flex flex-col min-h-[400px]"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-500/5 via-purple-500/5 to-transparent opacity-50 pointer-events-none"></div>
            
            <div className="flex-grow relative flex flex-col items-center justify-center mb-8">
              <div className="w-32 h-32 border border-gray-200 bg-white shadow-sm flex items-center justify-center mb-6 relative z-10">
                <BarChart3 className="w-8 h-8 text-gray-400" />
                {/* Dashed lines extending out */}
                <div className="absolute top-1/2 -right-12 w-12 border-t border-dashed border-gray-300"></div>
                <div className="absolute -bottom-8 left-1/2 h-8 border-l border-dashed border-gray-300"></div>
              </div>
              
              <div className="w-full max-w-[200px] space-y-2 relative z-10">
                <div className="bg-white border border-gray-200 shadow-sm rounded px-3 py-2 flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-wider text-gray-600 font-medium">Live Data Sync</span>
                  <div className="w-6 h-3 bg-purple-500 rounded-full relative">
                    <div className="absolute right-0.5 top-0.5 w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="bg-white border border-gray-200 shadow-sm rounded px-3 py-2 flex items-center justify-between opacity-70">
                  <span className="text-[9px] uppercase tracking-wider text-gray-500 font-medium">Batch Processing</span>
                  <div className="w-6 h-3 bg-gray-200 rounded-full relative">
                    <div className="absolute left-0.5 top-0.5 w-2 h-2 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 mt-auto">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Lumina Analytics</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Interactive data visualization dashboards helping enterprise teams make faster, data-driven decisions.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Aura Health */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-4 bg-gray-50 border border-gray-200 rounded-xl p-6 relative overflow-hidden group flex flex-col min-h-[400px]"
          >
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-purple-500/10 to-transparent opacity-60 pointer-events-none"></div>
            
            <div className="flex-grow relative flex flex-col items-end justify-center mb-8 space-y-3">
              <div className="absolute top-4 left-4 w-10 h-10 border border-purple-200 bg-purple-50 flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-600" />
                {/* Corner markers */}
                <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-purple-400"></div>
                <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-purple-400"></div>
              </div>
              
              {[
                { label: 'Patient Records', active: false, width: 'w-48' },
                { label: 'Prescriptions', active: true, width: 'w-56' },
                { label: 'Lab Results', active: false, width: 'w-40' },
                { label: 'Telehealth', active: true, width: 'w-64' },
              ].map((item, i) => (
                <div key={i} className={`${item.width} bg-white border border-gray-200 rounded px-4 py-2.5 flex items-center justify-between relative z-10 shadow-sm`}>
                  <span className="text-[9px] uppercase tracking-wider text-gray-700 font-medium">{item.label}</span>
                  <div className={`w-7 h-3.5 rounded-full relative ${item.active ? 'bg-purple-500' : 'bg-gray-200'}`}>
                    <div className={`absolute top-0.5 w-2.5 h-2.5 bg-white rounded-full transition-all shadow-sm ${item.active ? 'right-0.5' : 'left-0.5'}`}></div>
                  </div>
                  {item.active && (
                    <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-8 h-px bg-gradient-to-r from-transparent to-purple-400"></div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="relative z-10 mt-auto">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aura Health</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Secure, accessible patient portal with complex role-based access controls and telemedicine integration.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Nexus Commerce */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="md:col-span-5 bg-gray-50 border border-gray-200 rounded-xl p-6 relative overflow-hidden group flex flex-col min-h-[300px]"
          >
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-purple-500/10 to-transparent opacity-50 pointer-events-none"></div>
            
            <div className="flex-grow relative flex items-center justify-center mb-8">
              <div className="w-full max-w-xs relative z-10">
                <div className="bg-white border border-purple-200 rounded-md p-3 flex items-center space-x-3 mb-4 shadow-sm">
                  <div className="w-6 h-6 bg-purple-100 flex items-center justify-center rounded">
                    <Zap className="w-3 h-3 text-purple-600" />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-purple-700 font-medium">Processing Checkout</span>
                  <div className="ml-auto w-3 h-3 border border-gray-300 rounded-sm"></div>
                </div>
                
                {/* Progress line */}
                <div className="flex items-center space-x-2">
                  <div className="h-px bg-gradient-to-r from-purple-500/0 via-purple-500 to-purple-600 w-2/3 shadow-[0_0_8px_rgba(168,85,247,0.4)]"></div>
                  <div className="h-px bg-transparent w-1/3 border-t border-dashed border-gray-300"></div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 mt-auto">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Nexus Commerce</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                High-performance headless e-commerce storefront optimized for sub-second page loads and maximum conversion.
              </p>
            </div>
          </motion.div>

          {/* Card 5: Omni Logistics */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="md:col-span-7 bg-gray-50 border border-gray-200 rounded-xl p-6 relative overflow-hidden group flex flex-col min-h-[300px]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>
            
            <div className="flex-grow relative flex items-center justify-center mb-8 py-8">
              {/* Node Graph */}
              <div className="relative w-full max-w-md h-32 z-10">
                {/* Center Node */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)] z-20">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                
                {/* Connecting Lines */}
                <div className="absolute top-1/2 left-4 right-4 h-px border-t border-dashed border-gray-300 -translate-y-1/2 z-0"></div>
                <div className="absolute top-4 bottom-4 left-1/2 w-px border-l border-dashed border-gray-300 -translate-x-1/2 z-0"></div>
                
                {/* Peripheral Nodes */}
                <div className="absolute top-1/2 left-8 -translate-y-1/2 w-6 h-6 bg-white border border-gray-200 shadow-sm rounded flex items-center justify-center z-10">
                  <div className="w-3 h-3 bg-gray-300 rounded-sm"></div>
                </div>
                <div className="absolute top-1/2 right-8 -translate-y-1/2 w-6 h-6 bg-white border border-gray-200 shadow-sm rounded flex items-center justify-center z-10">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                </div>
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border border-gray-200 shadow-sm rounded flex items-center justify-center z-10">
                  <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-gray-300"></div>
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border border-gray-200 shadow-sm rounded flex items-center justify-center z-10">
                  <div className="w-3 h-3 border border-gray-300 rounded-sm"></div>
                </div>
                
                {/* Crosshairs */}
                <div className="absolute top-1/2 left-4 -translate-y-1/2 w-2 h-2 border border-gray-300 bg-white"></div>
                <div className="absolute top-1/2 right-4 -translate-y-1/2 w-2 h-2 border border-gray-300 bg-white"></div>
              </div>
            </div>
            
            <div className="relative z-10 mt-auto">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Omni Logistics</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Complex supply chain routing and real-time fleet management platform for global shipping operations.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
