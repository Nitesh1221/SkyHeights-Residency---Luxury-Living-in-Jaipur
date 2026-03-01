'use client';

import Image from 'next/image';
import { Download } from 'lucide-react';

const plans = [
  {
    type: "2BHK Apartment",
    area: "1250 Sq. Ft.",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800&h=800"
  },
  {
    type: "3BHK Apartment",
    area: "1650 Sq. Ft.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800&h=800"
  }
];

export default function FloorPlans() {
  return (
    <section id="floor-plans" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif md:text-5xl font-serif text-slate-900 mb-4">Thoughtful Floor Plans</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-slate-900/60 max-w-2xl mx-auto">
            Spacious layouts designed to maximize natural light and ventilation, ensuring a premium living experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {plans.map((plan, index) => (
            <div key={index} className="bg-slate-900/5 p-8 rounded-sm border border-slate-900/10 group">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900">{plan.type}</h3>
                  <p className="text-amber-500 font-medium">Super Built-up Area: {plan.area}</p>
                </div>
                <button className="p-3 bg-white rounded-full shadow-md hover:bg-amber-500 hover:text-white transition-all">
                  <Download className="w-5 h-5" />
                </button>
              </div>
              
              <div className="relative aspect-square bg-white rounded-sm overflow-hidden border border-slate-900/10 p-4">
                <Image
                  src={plan.image}
                  alt={plan.type}
                  fill
                  className="object-cover p-4 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <button className="w-full mt-8 bg-slate-900 text-white py-4 font-bold hover:bg-amber-500 hover:text-slate-900 transition-all">
                Download Floor Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
