import React from 'react';
import { TESTIMONIALS } from '../constants';
import SectionHeading from './SectionHeading';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-emerald-950 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/henna.png')]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Kind Words" subtitle="What our beautiful brides and clients have to say." light />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {TESTIMONIALS.map((review) => (
            <div key={review.id} className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl relative">
              <Quote className="absolute top-4 right-4 text-amber-500/30 w-12 h-12" />
              <div className="flex gap-1 mb-4 text-amber-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-lg italic text-gray-200 mb-6 font-light">"{review.content}"</p>
              <div>
                <h4 className="font-serif font-bold text-xl text-amber-200">{review.name}</h4>
                <p className="text-sm text-emerald-200">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;