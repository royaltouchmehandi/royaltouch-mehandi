
import React from 'react';
import { SERVICES } from '../constants';
import SectionHeading from './SectionHeading';
import { ArrowRight, Sparkles } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Our Services" 
          subtitle="From the first delicate line to the final dark stain, we offer a range of henna services tailored to your occasion."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                {service.imageUrl ? (
                  <img 
                    src={service.imageUrl} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full bg-emerald-100 flex items-center justify-center">
                    <Sparkles className="text-emerald-300 w-16 h-16" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                
                {/* Badge for Bridal */}
                {service.id === 'bridal' && (
                   <div className="absolute top-4 right-4 bg-amber-400 text-emerald-950 text-xs font-bold px-3 py-1 rounded-full shadow-md">
                     Most Popular
                   </div>
                )}
              </div>

              {/* Content Section */}
              <div className="p-6 relative">
                {/* Floating Icon */}
                <div className="absolute -top-8 right-6 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg text-emerald-800 group-hover:text-amber-500 transition-colors">
                  <Sparkles size={24} />
                </div>

                <h3 className="text-2xl font-serif font-bold text-emerald-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                  {service.description}
                </p>
                
                <a 
                  href="#contact" 
                  className="inline-flex items-center text-emerald-700 font-semibold text-sm hover:text-amber-600 transition-colors group/link"
                >
                  Book This Service 
                  <ArrowRight size={16} className="ml-2 transform group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
