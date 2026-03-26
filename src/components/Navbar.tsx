import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F7F7F5]/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-display font-bold text-xl tracking-tight">
          Signal Studio.
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#services" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Services</a>
          <a href="#process" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Process</a>
          <a href="#work" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Work</a>
          <a href="#pricing" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Pricing</a>
          <button className="bg-[#121212] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-black/80 transition-colors">
            Book a Strategy Call
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-[#F7F7F5] border-b border-black/5 p-6 flex flex-col space-y-4 shadow-lg">
          <a href="#services" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#process" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Process</a>
          <a href="#work" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Work</a>
          <a href="#pricing" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Pricing</a>
          <button className="bg-[#121212] text-white px-5 py-3 rounded-full text-base font-medium mt-4">
            Book a Strategy Call
          </button>
        </div>
      )}
    </nav>
  );
}
