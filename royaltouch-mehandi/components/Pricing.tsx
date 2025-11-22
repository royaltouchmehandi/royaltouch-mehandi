import React from 'react';
import { PRICING_PACKAGES } from '../constants';
import SectionHeading from './SectionHeading';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Packages & Pricing" 
          subtitle="Transparent pricing tailored to your needs. Custom packages available upon request."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRICING_PACKAGES.map((pkg, index) => (
            <div 
              key={index} 
              className={`relative flex flex-col p-6 rounded-2xl border transition-all duration-300 ${
                pkg.isFeatured 
                  ? 'border-amber-400 bg-emerald-900 text-white shadow-2xl scale-105 z-10' 
                  : 'border-gray-200 bg-white text-gray-800 hover:border-emerald-300 hover:shadow-lg'
              }`}
            >
              {pkg.isFeatured && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-400 text-emerald-950 text-xs font-bold uppercase px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <h3 className={`text-xl font-bold mb-4 font-serif ${pkg.isFeatured ? 'text-amber-200' : 'text-emerald-900'}`}>
                {pkg.title}
              </h3>
              
              <div className="mb-6">
                <span className="text-4xl font-bold">{pkg.price}</span>
                {!pkg.price.includes('/') && <span className="text-sm opacity-80"> / package</span>}
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <Check size={18} className={`flex-shrink-0 ${pkg.isFeatured ? 'text-amber-400' : 'text-emerald-600'}`} />
                    <span className="opacity-90">{feature}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="#contact" 
                className={`w-full py-3 rounded-lg text-center font-bold text-sm transition-colors ${
                  pkg.isFeatured 
                    ? 'bg-amber-400 text-emerald-900 hover:bg-amber-300' 
                    : 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                }`}
              >
                Choose Plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;