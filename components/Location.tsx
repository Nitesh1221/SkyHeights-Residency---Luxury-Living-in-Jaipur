'use client';

import { MapPin, Plane, Train, School, ShoppingBag } from 'lucide-react';

const locations = [
  {
    icon: Train,
    title: "Metro Station",
    distance: "5 Mins"
  },
  {
    icon: Plane,
    title: "International Airport",
    distance: "15 Mins"
  },
  {
    icon: School,
    title: "Premium Schools",
    distance: "10 Mins"
  },
  {
    icon: ShoppingBag,
    title: "Major Malls",
    distance: "8 Mins"
  }
];

export default function Location() {
  return (
    <section id="location" className="py-24 bg-slate-900/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif md:text-5xl font-serif text-slate-900 mb-6">Location Advantage</h2>
            <div className="w-24 h-1 bg-amber-500 mb-8"></div>
            <p className="text-slate-900/70 text-lg mb-10">
              SkyHeights Residency is strategically located in Jaipur&apos;s most promising residential hub, offering seamless connectivity to all major landmarks.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {locations.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-full shadow-sm">
                    <item.icon className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-900/60 text-sm">{item.distance} Drive</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 flex items-center text-slate-900 font-semibold">
              <MapPin className="w-5 h-5 mr-2 text-amber-500" />
              <span>Tonk Road, Jaipur, Rajasthan</span>
            </div>
          </div>

          <div className="relative h-[450px] bg-white rounded-sm shadow-2xl overflow-hidden border-8 border-white">
            {/* Placeholder for Map */}
            <div className="absolute inset-0 bg-slate-900/5 flex flex-col items-center justify-center text-center p-8 pointer-events-none">
              <MapPin className="w-16 h-16 text-slate-900/20 mb-4" />
              <p className="text-slate-900/60 font-medium">Interactive Map Integration</p>
              <p className="text-slate-900/40 text-sm mt-2">Showing SkyHeights Residency & Surrounding Landmarks</p>
            </div>
            {/* In a real app, you'd use Google Maps or similar here */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56963.9143360212!2d75.7644778!3d26.832448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db61232b1210f%3A0x27d8d051950083cc!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="opacity-90 hover:opacity-100 transition-all duration-500"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
