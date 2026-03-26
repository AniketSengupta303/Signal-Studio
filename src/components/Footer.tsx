import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-black/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="col-span-2">
            <div className="font-display font-bold text-2xl tracking-tight mb-4">
              Signal Studio.
            </div>
            <p className="text-black/60 max-w-sm">
              Strategic UX design for ambitious digital products. We help founders build interfaces that convert and scale.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-3 text-sm text-black/60">
              <li><a href="#services" className="hover:text-black transition-colors">Services</a></li>
              <li><a href="#process" className="hover:text-black transition-colors">Process</a></li>
              <li><a href="#work" className="hover:text-black transition-colors">Work</a></li>
              <li><a href="#pricing" className="hover:text-black transition-colors">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Social</h4>
            <ul className="space-y-3 text-sm text-black/60">
              <li><a href="#" className="hover:text-black transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-black transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Dribbble</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-black/5 text-sm text-black/40">
          <p>© {new Date().getFullYear()} Signal Studio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
