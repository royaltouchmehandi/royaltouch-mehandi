import React from 'react';
import SectionHeading from './SectionHeading';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-stone-50 relative">
       {/* Decorative pattern */}
       <div className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none">
         <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#065f46" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.9C87.4,-34.7,90.1,-20.4,85.8,-7.4C81.5,5.6,70.2,17.3,60.2,27.2C50.2,37.1,41.5,45.2,32.2,52.3C22.9,59.4,13.1,65.5,2.1,61.9C-8.9,58.3,-21.1,44.9,-33.4,34.9C-45.7,24.9,-58.1,18.3,-65.4,6.7C-72.7,-4.9,-74.9,-21.5,-67.4,-34.5C-59.9,-47.5,-42.7,-56.9,-27.1,-63.3C-11.5,-69.7,2.5,-73.1,17.2,-74.1C31.9,-75.1,47.3,-73.7,44.7,-76.4Z" transform="translate(100 100)" />
         </svg>
       </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="relative order-2 md:order-1">
             <div className="absolute -inset-4 bg-emerald-200 rounded-tr-[50px] rounded-bl-[50px] -z-10 transform rotate-2"></div>
             <img 
               src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/848a1139-a7fb-4bac-af9a-ab50fe456800/public" 
               alt="Mehandi Artistry" 
               className="w-full h-auto rounded-tr-[50px] rounded-bl-[50px] shadow-2xl border-4 border-white object-cover"
             />
             <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg max-w-xs hidden sm:block">
               <p className="font-serif text-emerald-900 italic">"Mehndi is not just art; it is the color of celebration."</p>
             </div>
          </div>

          <div className="order-1 md:order-2">
            <h3 className="text-amber-600 font-bold uppercase tracking-wider mb-2">About The Artist</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-emerald-950 font-bold mb-6">Putting Heart Into Every Henna Stroke</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Namaste! I am the lead artist behind <span className="font-bold text-emerald-900">RoyalTouch Mehandi</span>. With over 8 years of experience in the art of Henna, I have had the privilege of adorning hundreds of brides and clients for their most cherished moments.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              My style is a fusion of intricate traditional Indian motifs and the bold flow of Arabic designs. I pride myself on using <span className="font-semibold">100% organic, chemical-free henna</span> that yields a rich, dark stain and is safe for all skin types.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Bridal Specialist', '100% Organic Henna', 'Custom Designs', 'Available for Travel'].map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle2 className="text-amber-500" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
               {/* Signature removed or kept as placeholder if desired, currently removed to clean up if no image available */}
               <p className="font-serif text-3xl text-emerald-800 opacity-80">Royal Touch</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;