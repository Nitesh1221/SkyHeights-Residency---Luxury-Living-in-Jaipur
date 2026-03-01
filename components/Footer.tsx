'use client';

import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="text-2xl font-serif font-serif font-bold tracking-tight text-slate-900 mb-6">
              SKY<span className="text-amber-500">HEIGHTS</span>
            </div>
            <p className="text-slate-900/60 mb-8 leading-relaxed">
              Elevating the standard of luxury living in Jaipur. A project by SkyHeights Developers, committed to excellence and quality.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-900/5 rounded-full flex items-center justify-center text-slate-900 hover:bg-amber-500 hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900/5 rounded-full flex items-center justify-center text-slate-900 hover:bg-amber-500 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900/5 rounded-full flex items-center justify-center text-slate-900 hover:bg-amber-500 hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900/5 rounded-full flex items-center justify-center text-slate-900 hover:bg-amber-500 hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
                <span className="text-slate-900/60 text-sm">SkyHeights Sales Gallery, Tonk Road, Jaipur, Rajasthan - 302018</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
                <span className="text-slate-900/60 text-sm">+91 90241 76924</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
                <span className="text-slate-900/60 text-sm">sales@skyheights.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#highlights" className="text-slate-900/60 hover:text-amber-500 text-sm transition-colors">Project Highlights</a></li>
              <li><a href="#amenities" className="text-slate-900/60 hover:text-amber-500 text-sm transition-colors">Amenities</a></li>
              <li><a href="#floor-plans" className="text-slate-900/60 hover:text-amber-500 text-sm transition-colors">Floor Plans</a></li>
              <li><a href="#pricing" className="text-slate-900/60 hover:text-amber-500 text-sm transition-colors">Pricing</a></li>
              <li><a href="#contact" className="text-slate-900/60 hover:text-amber-500 text-sm transition-colors">Book Site Visit</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-wider">RERA Details</h4>
            <p className="text-slate-900/60 text-sm mb-4">
              SkyHeights Residency is a RERA approved project.
            </p>
            <div className="p-4 bg-slate-900/5 border border-slate-900/10 rounded-sm">
              <p className="text-slate-900 font-bold text-xs uppercase tracking-widest mb-1">RERA Registration No.</p>
              <p className="text-amber-500 font-bold">RAJ/P/2026/XXXX</p>
            </div>
            <p className="text-[10px] text-slate-900/40 mt-4 uppercase tracking-tighter">
              Verify at: rera.rajasthan.gov.in
            </p>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900/10 text-center">
          <p className="text-slate-900/40 text-xs leading-relaxed max-w-4xl mx-auto">
            Disclaimer: The information provided on this website is for general informational purposes only. All images, plans, and specifications are artistic impressions and are subject to change. This is not a legal offering. Please contact our sales team for the most accurate and updated information.
          </p>
          <p className="text-slate-900/60 text-sm mt-6">
            © 2026 SkyHeights Residency. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
