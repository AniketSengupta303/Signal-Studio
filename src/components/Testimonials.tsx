import React from 'react';
import { motion } from 'motion/react';

const testimonials = [
  {
    quote: "Working with Signal Studio was a game-changer. They understood our complex technical constraints and delivered a UI that our users actually love.",
    author: "David Chen",
    role: "Founder, Nexus Data",
    avatar: "https://picsum.photos/seed/david/100/100"
  },
  {
    quote: "The design system they built for us cut our front-end development time in half. Professional, communicative, and incredibly talented.",
    author: "Elena Rodriguez",
    role: "VP of Engineering, Acme Corp",
    avatar: "https://picsum.photos/seed/elena/100/100"
  },
  {
    quote: "They don't just design screens; they design solutions to business problems. Our conversion rate increased by 45% within a month of launch.",
    author: "Marcus Johnson",
    role: "Product Lead, GlobalTech",
    avatar: "https://picsum.photos/seed/marcus/100/100"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-display font-semibold mb-4">Don't just take our word for it.</h2>
        <p className="text-lg text-black/60">Hear from the founders and product leaders we've partnered with.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm flex flex-col justify-between"
          >
            <p className="text-lg text-black/80 mb-8 leading-relaxed">"{t.quote}"</p>
            <div className="flex items-center space-x-4">
              <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
              <div>
                <p className="font-semibold text-black">{t.author}</p>
                <p className="text-sm text-black/60">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
