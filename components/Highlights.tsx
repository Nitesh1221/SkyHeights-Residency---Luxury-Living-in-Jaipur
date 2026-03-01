'use client';

import { MapPin, ShieldCheck, Users, Dumbbell, TreePine, TrendingUp } from 'lucide-react';

const highlights = [
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Situated in the heart of Jaipur with excellent connectivity."
  },
  {
    icon: ShieldCheck,
    title: "24x7 Security",
    description: "Advanced 3-tier security system for your peace of mind."
  },
  {
    icon: Users,
    title: "Gated Community",
    description: "A secure and vibrant community of like-minded individuals."
  },
  {
    icon: Dumbbell,
    title: "Clubhouse & Gym",
    description: "State-of-the-art fitness center and luxury clubhouse."
  },
  {
    icon: TreePine,
    title: "80% Open Space",
    description: "Lush green landscapes and wide open breathing spaces."
  },
  {
    icon: TrendingUp,
    title: "High Rental Potential",
    description: "Excellent investment opportunity with high ROI."
  }
];

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif md:text-5xl font-serif text-slate-900 mb-4">Project Highlights</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div 
              key={index} 
              className="p-8 border border-slate-900/5 hover:border-amber-500/30 hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 bg-slate-900/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-500/10 transition-colors">
                <item.icon className="w-7 h-7 text-slate-900 group-hover:text-amber-500 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-900/60 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
