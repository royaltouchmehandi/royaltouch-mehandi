import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/a7acc899-bfa7-413b-6a92-b0d8230f0e00/publicContain" 
          alt="Beautiful Mehndi Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-900/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <h2 className="text-amber-400 font-medium tracking-[0.2em] uppercase mb-4 animate-fade-in-up">
          Welcome to RoyalTouch
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
          Where Art Meets <br />
          <span className="italic text-amber-200">Tradition</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-100 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Professional Mehndi Artist specializing in intricate Bridal, classic Indian, and modern Arabic designs for your most special occasions.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#contact" 
            className="px-8 py-4 bg-amber-500 text-emerald-950 font-bold rounded-full hover:bg-amber-400 transition transform hover:scale-105 shadow-xl flex items-center gap-2"
          >
            Book Appointment <ArrowRight size={20} />
          </a>
          <a 
            href="#gallery" 
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-emerald-900 transition"
          >
            View Portfolio
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;