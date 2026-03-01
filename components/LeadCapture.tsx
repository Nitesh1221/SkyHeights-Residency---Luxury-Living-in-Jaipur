'use client';

import { useState } from 'react';
import { Send, PhoneCall } from 'lucide-react';

export default function LeadCapture() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    unit: '3BHK'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! Our team will contact you shortly.');
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <h2 className="text-4xl font-serif md:text-6xl mb-6">Book a Free Site Visit Today</h2>
            <p className="text-white/60 text-xl mb-10 leading-relaxed">
              Experience the luxury firsthand. Join us for an exclusive site tour and get a detailed walkthrough of our model apartment.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center border border-amber-500/20">
                  <PhoneCall className="w-8 h-8 text-amber-500" />
                </div>
                <div>
                  <p className="text-white/40 text-sm uppercase tracking-widest">Call for Inquiry</p>
                  <p className="text-2xl font-serif font-bold">+91 90241 76924</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-8">Request a Callback</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-900/60 mb-2 uppercase tracking-wider">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-slate-900/5 border border-slate-900/10 focus:border-amber-500 focus:outline-none transition-colors"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-900/60 mb-2 uppercase tracking-wider">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 bg-slate-900/5 border border-slate-900/10 focus:border-amber-500 focus:outline-none transition-colors"
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-900/60 mb-2 uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-slate-900/5 border border-slate-900/10 focus:border-amber-500 focus:outline-none transition-colors"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-900/60 mb-2 uppercase tracking-wider">Preferred Unit</label>
                <select 
                  className="w-full px-4 py-3 bg-slate-900/5 border border-slate-900/10 focus:border-amber-500 focus:outline-none transition-colors"
                  value={formState.unit}
                  onChange={(e) => setFormState({...formState, unit: e.target.value})}
                >
                  <option value="2BHK">2BHK Apartment</option>
                  <option value="3BHK">3BHK Apartment</option>
                  <option value="Penthouse">Penthouse</option>
                </select>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-4 font-bold hover:bg-amber-500 hover:text-slate-900 transition-all flex items-center justify-center group"
              >
                Request Callback
                <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
