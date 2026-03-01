'use client';

import Image from 'next/image';
import { Download, Calendar } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1920&h=1080"
          alt="SkyHeights Residency Exterior"
          fill
          className="object-cover brightness-[0.4]"
          priority
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-1 border border-amber-500/50 bg-amber-500/10 backdrop-blur-sm text-amber-500 text-sm font-semibold tracking-widest uppercase mb-6">
            New Launch in Jaipur
          </div>
          <h1 className="text-5xl font-serif md:text-7xl text-white font-serif leading-tight mb-6">
            Luxury 3BHK Apartments in <span className="text-amber-500 italic">Prime Jaipur</span> Location
          </h1>
          <p className="text-xl md:text-2xl font-serif text-white/80 mb-10 font-light tracking-wide">
            Starting ₹75 Lakhs | Limited Units Available | RERA Approved
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-amber-500 hover:bg-amber-500/90 text-slate-900 font-bold py-4 px-8 rounded-sm transition-all flex items-center justify-center">
              <Calendar className="w-5 h-5 mr-2" />
              Book Site Visit
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white font-bold py-4 px-8 rounded-sm transition-all flex items-center justify-center">
              <Download className="w-5 h-5 mr-2" />
              Download Brochure
            </button>
          </div>

          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-white/60 text-sm tracking-widest uppercase">
              RERA Reg. No: RAJ/P/2026/XXXX
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
