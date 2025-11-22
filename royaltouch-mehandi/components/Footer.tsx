import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <img 
                src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/7aa9cff7-d7ea-459d-79b9-3d4fa19de900/publicContain" 
                alt="Royal Touch Logo" 
                className="h-12 w-auto rounded-full border border-gray-700"
              />
              <h2 className="text-2xl font-serif font-bold text-white">RoyalTouch<span className="text-amber-500">.</span></h2>
            </div>
            <p className="text-gray-400 text-sm">Adorning hands with love and tradition.</p>
          </div>

          <div className="flex space-x-6">
            {NAV_LINKS.map(link => (
              <a key={link.name} href={link.href} className="text-gray-400 hover:text-amber-500 text-sm transition-colors">
                {link.name}
              </a>
            ))}
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} RoyalTouch Mehandi. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;