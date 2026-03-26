import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const plans = [
  {
    name: 'UX Audit',
    price: '$2,500',
    desc: 'Perfect for identifying friction points in your current product.',
    features: [
      'Comprehensive heuristic evaluation',
      'User journey analysis',
      'Actionable recommendations report',
      '1-hour strategy presentation',
      'Delivered in 1 week'
    ],
    cta: 'Book an Audit',
    highlighted: false
  },
  {
    name: 'Product Design',
    price: 'From $10k',
    desc: 'End-to-end design for a new feature or product redesign.',
    features: [
      'User research & wireframing',
      'High-fidelity UI design',
      'Interactive prototypes',
      'Developer handoff assets',
      'Weekly syncs & updates'
    ],
    cta: 'Discuss Your Project',
    highlighted: true
  },
  {
    name: 'Design Partner',
    price: '$8,000/mo',
    desc: 'Ongoing design support embedded within your team.',
    features: [
      'Dedicated senior designer',
      'Unlimited design requests',
      'Pause or cancel anytime',
      'Design system maintenance',
      'Direct Slack communication'
    ],
    cta: 'Apply for Partnership',
    highlighted: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white border-y border-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-4xl font-display font-semibold mb-4">Transparent pricing for serious teams.</h2>
          <p className="text-lg text-black/60">Choose the engagement model that fits your current stage and needs.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`p-8 rounded-3xl border ${
                plan.highlighted 
                  ? 'bg-[#121212] text-white border-transparent shadow-xl md:-translate-y-4' 
                  : 'bg-[#F7F7F5] border-black/10 text-black'
              }`}
            >
              <h3 className="text-xl font-display font-semibold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-6 ${plan.highlighted ? 'text-white/60' : 'text-black/60'}`}>{plan.desc}</p>
              <div className="mb-8">
                <span className="text-4xl font-display font-bold">{plan.price}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start">
                    <CheckCircle2 className={`w-5 h-5 mr-3 flex-shrink-0 ${plan.highlighted ? 'text-[#3A5A60]' : 'text-black/40'}`} />
                    <span className={`text-sm ${plan.highlighted ? 'text-white/80' : 'text-black/80'}`}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-4 rounded-full text-sm font-semibold transition-colors ${
                plan.highlighted
                  ? 'bg-white text-black hover:bg-gray-100'
                  : 'bg-white border border-black/10 text-black hover:border-black/30'
              }`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
