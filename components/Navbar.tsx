'use client';

import { Phone, MessageCircle } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <span className="text-2xl font-serif font-serif font-bold tracking-tight text-slate-900">
              SKY<span className="text-amber-500">HEIGHTS</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#highlights" className="text-sm font-medium hover:text-amber-500 transition-colors">Highlights</a>
            <a href="#amenities" className="text-sm font-medium hover:text-amber-500 transition-colors">Amenities</a>
            <a href="#pricing" className="text-sm font-medium hover:text-amber-500 transition-colors">Pricing</a>
            <a href="#location" className="text-sm font-medium hover:text-amber-500 transition-colors">Location</a>
          </div>

          <div className="flex items-center space-x-4">
            <a 
              href="tel:+919024176924" 
              className="flex items-center text-slate-900 font-semibold hover:text-amber-500 transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">+91 90241 76924</span>
            </a>
            <a 
              href="https://wa.me/919024176924" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white p-2 rounded-full hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
