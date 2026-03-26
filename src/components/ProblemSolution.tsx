import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Layers, ChevronDown, Download } from 'lucide-react';
import { toPng } from 'html-to-image';

export default function ProblemSolution() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!sectionRef.current) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(sectionRef.current, {
        pixelRatio: 2,
        backgroundColor: '#FAFAFA',
        filter: (node) => {
          // Exclude the download button container
          if (node instanceof HTMLElement && node.dataset.exclude === 'true') {
            return false;
          }
          return true;
        }
      });
      const link = document.createElement('a');
      link.download = 'our-solutions-section.png';
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Failed to generate PNG', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-[#FAFAFA] relative">
      <div className="absolute top-6 right-6 z-50" data-exclude="true">
        <button 
          onClick={handleDownload}
          disabled={isDownloading}
          className="flex items-center gap-2 bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          {isDownloading ? 'Generating...' : 'Download PNG'}
        </button>
      </div>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-500 text-blue-500 text-xs font-semibold mb-6">
              Our Solutions
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-semibold mb-6 text-gray-900 tracking-tight">
              Great products fail because of confusing UX.
            </h2>
            <p className="text-lg text-gray-500">
              You've built a powerful product, but users are dropping off. They don't understand the value, they get lost in the interface, and your conversion rates are suffering.
            </p>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100"
          >
            <div className="bg-[#F9F9F9] rounded-2xl h-72 mb-4 flex items-center justify-center relative overflow-hidden">
              <div className="bg-white w-[85%] rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider mb-1">Completion Rate</div>
                    <div className="text-2xl font-bold flex items-center text-gray-900">
                      94% <span className="ml-2 text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-semibold">+12%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider mb-1">Active Users</div>
                    <div className="text-lg font-bold text-gray-900">1,206</div>
                  </div>
                </div>
                {/* Chart */}
                <div className="relative h-16 w-full">
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between">
                    <div className="border-t border-gray-50 w-full"></div>
                    <div className="border-t border-gray-50 w-full"></div>
                    <div className="border-t border-gray-50 w-full"></div>
                    <div className="border-t border-gray-50 w-full"></div>
                  </div>
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 60" preserveAspectRatio="none">
                    <path d="M0,50 L20,40 L40,45 L60,20 L80,30 L100,10 L120,25 L140,5 L160,15 L180,5 L200,0" fill="none" stroke="#3B82F6" strokeWidth="2" />
                    <circle cx="200" cy="0" r="4" fill="#3B82F6" className="drop-shadow-md" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <h3 className="text-xl font-bold mb-2 text-gray-900">Frictionless Onboarding</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Get users to their "Aha!" moment faster with streamlined, intuitive flows.</p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100"
          >
            <div className="bg-[#F9F9F9] rounded-2xl h-72 mb-4 flex items-center justify-center relative overflow-hidden">
              {/* Center icon */}
              <div className="w-16 h-16 bg-white rounded-full shadow-sm border border-gray-100 flex items-center justify-center z-10 relative">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-blue-500" />
                </div>
              </div>
              {/* Floating pills */}
              <div className="absolute top-[20%] left-[10%] bg-white text-[10px] font-medium px-3 py-1.5 rounded-full shadow-sm border border-gray-100 rotate-[-4deg] text-gray-600">Simplify navigation</div>
              <div className="absolute bottom-[25%] left-[15%] bg-blue-50 text-blue-600 text-[10px] font-medium px-3 py-1.5 rounded-full shadow-sm border border-blue-100 rotate-[3deg]">Optimize onboarding flow</div>
              <div className="absolute top-[30%] right-[10%] bg-white text-[10px] font-medium px-3 py-1.5 rounded-full shadow-sm border border-gray-100 rotate-[5deg] text-gray-600">Test premium model</div>
              <div className="absolute bottom-[20%] right-[15%] bg-white text-[10px] font-medium px-3 py-1.5 rounded-full shadow-sm border border-gray-100 rotate-[-3deg] text-gray-600">Fix churn spike</div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <h3 className="text-xl font-bold mb-2 text-gray-900">Intuitive Navigation</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Make complex features feel simple with clear information architecture.</p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100"
          >
            <div className="bg-[#F9F9F9] rounded-2xl h-72 mb-4 flex items-center justify-center relative overflow-hidden">
              <div className="w-[85%] space-y-3">
                {[
                  { name: 'Core Components', val: '↑ 12%', color: 'bg-blue-600', bg: 'bg-blue-50', text: 'text-blue-600' },
                  { name: 'Design Tokens', val: '↓ 6%', color: 'bg-orange-500', bg: 'bg-orange-50', text: 'text-orange-600' },
                  { name: 'Documentation', val: '↑ 10%', color: 'bg-teal-500', bg: 'bg-teal-50', text: 'text-teal-600' }
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center text-white shadow-sm`}>
                        <Layers className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-gray-800">{item.name}</span>
                    </div>
                    <div className={`${item.bg} ${item.text} text-[10px] font-bold px-2 py-1 rounded-full`}>{item.val}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <h3 className="text-xl font-bold mb-2 text-gray-900">Scalable Systems</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Build faster with a cohesive component library and design tokens.</p>
            </div>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100"
          >
            <div className="bg-[#F9F9F9] rounded-2xl h-72 mb-4 flex items-center justify-center relative overflow-hidden">
              <div className="bg-white w-[85%] rounded-xl shadow-sm border border-gray-100 p-5 relative">
                <div className="flex justify-between items-center mb-6">
                  <div className="text-xs font-semibold text-gray-800">Retention</div>
                  <div className="bg-blue-50 text-blue-600 text-[9px] font-bold px-2 py-1 rounded-full flex items-center">30 days <ChevronDown className="w-3 h-3 ml-1"/></div>
                </div>
                {/* Chart */}
                <div className="relative h-24 w-full flex">
                   {/* Y-axis labels */}
                   <div className="flex flex-col justify-between text-[8px] text-gray-400 pr-2 h-full pb-4">
                     <span>50%</span>
                     <span>40%</span>
                     <span>30%</span>
                     <span>20%</span>
                   </div>
                   <div className="relative flex-grow h-full border-b border-l border-gray-100">
                     <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                       <path d="M0,70 C30,70 40,20 60,20 C80,20 90,60 110,60 C130,60 140,10 160,10 C180,10 190,40 200,40" fill="none" stroke="#3B82F6" strokeWidth="2" />
                       <path d="M0,70 C30,70 40,20 60,20 C80,20 90,60 110,60 C130,60 140,10 160,10 C180,10 190,40 200,40 L200,80 L0,80 Z" fill="rgba(59, 130, 246, 0.1)" />
                       <circle cx="160" cy="10" r="4" fill="#3B82F6" className="drop-shadow-md" />
                     </svg>
                   </div>
                </div>
                {/* Floating avatars */}
                <div className="absolute -top-4 -left-4 bg-white p-1.5 rounded-full shadow-md flex items-center space-x-2 pr-3 border border-gray-100 z-10">
                  <img src="https://picsum.photos/seed/user5/32/32" className="w-5 h-5 rounded-full" referrerPolicy="no-referrer" />
                  <span className="text-[9px] font-medium text-gray-700">Checkout optimized</span>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white p-1.5 rounded-full shadow-md flex items-center space-x-2 pr-3 border border-gray-100 z-10">
                  <img src="https://picsum.photos/seed/user6/32/32" className="w-5 h-5 rounded-full" referrerPolicy="no-referrer" />
                  <span className="text-[9px] font-medium text-gray-700">Drop-off reduced</span>
                </div>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2">
              <h3 className="text-xl font-bold mb-2 text-gray-900">Conversion Optimization</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Turn visitors into loyal customers with data-driven design improvements.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
