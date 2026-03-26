import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'A standard product redesign typically takes 4-8 weeks, depending on the scope and complexity. We establish clear milestones and timelines during our discovery phase.'
  },
  {
    q: 'Do you implement the designs in code?',
    a: 'We specialize in UX/UI design and provide comprehensive developer handoff files (Figma). While we don\'t code the final product, we work closely with your engineering team to ensure accurate implementation.'
  },
  {
    q: 'How does the monthly design partner model work?',
    a: 'The partner model gives you a dedicated senior designer for a flat monthly fee. You can submit unlimited requests to your queue, and we deliver them one by one. You can pause or cancel at any time.'
  },
  {
    q: 'What is your revision policy?',
    a: 'We include two rounds of revisions for every major milestone. Our structured process ensures we are aligned early on, minimizing the need for major revisions late in the project.'
  },
  {
    q: 'How do we communicate during the project?',
    a: 'We set up a shared Slack channel for quick daily communication and use Figma for design feedback. We also hold weekly syncs via Google Meet to review progress and discuss next steps.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-display font-semibold mb-4">Common Questions</h2>
      </div>
      
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-black/10 rounded-2xl overflow-hidden bg-white">
            <button 
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <span className="font-semibold text-lg">{faq.q}</span>
              <ChevronDown className={`w-5 h-5 text-black/50 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-6 pb-6 text-black/60 leading-relaxed">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
