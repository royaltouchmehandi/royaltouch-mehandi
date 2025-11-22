import React, { useState } from 'react';
import SectionHeading from './SectionHeading';
import { MapPin, Phone, Mail, Instagram, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    location: '',
    occasion: 'Bridal',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your request has been sent. We will contact you shortly.`);
    setFormData({ name: '', date: '', location: '', occasion: 'Bridal', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Book Your Appointment" subtitle="Let's create something beautiful together. Fill out the form below." />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          
          {/* Contact Info Side */}
          <div className="bg-emerald-900 p-10 md:p-14 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-serif font-bold mb-6 text-amber-400">Get in Touch</h3>
              <p className="mb-8 text-emerald-100 leading-relaxed">
                Whether you have a design in mind or need a consultation, I'd love to hear from you. 
                Dates fill up fast, especially for wedding seasons!
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center text-amber-400">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-emerald-300 uppercase tracking-wide">Call / WhatsApp</p>
                    <p className="font-semibold text-lg">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center text-amber-400">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-emerald-300 uppercase tracking-wide">Email</p>
                    <p className="font-semibold text-lg">hello@royaltouchmehndi.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center text-amber-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-emerald-300 uppercase tracking-wide">Location</p>
                    <p className="font-semibold text-lg">New York, NY (Traveling Available)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <p className="mb-4 text-sm text-emerald-300">Follow for latest designs:</p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 border border-emerald-700 rounded-full flex items-center justify-center hover:bg-amber-500 hover:text-emerald-950 transition">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-10 md:p-14">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition"
                  placeholder="Jane Doe"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input 
                    type="date" 
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Occasion</label>
                  <select 
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition"
                  >
                    <option value="Bridal">Bridal</option>
                    <option value="Engagement">Engagement</option>
                    <option value="Festival">Festival</option>
                    <option value="Guest">Guest / Party</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location / Venue</label>
                <input 
                  type="text" 
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition"
                  placeholder="City, State"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message / Details</label>
                <textarea 
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition"
                  placeholder="Tell me about your design preferences..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-emerald-900 text-white font-bold py-4 rounded-lg hover:bg-emerald-800 transition shadow-lg flex items-center justify-center gap-2"
              >
                Send Inquiry <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;