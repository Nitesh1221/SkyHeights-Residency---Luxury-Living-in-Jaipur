'use client';

import { Check, Calendar } from 'lucide-react';

const pricing = [
  {
    type: "2BHK Luxury",
    size: "1250 Sq. Ft.",
    price: "₹75 Lakhs*",
    features: [
      "Spacious Bedrooms",
      "Modular Kitchen",
      "Premium Fittings",
      "Covered Parking"
    ],
    highlight: false
  },
  {
    type: "3BHK Premium",
    size: "1650 Sq. Ft.",
    price: "₹95 Lakhs*",
    features: [
      "Large Master Suite",
      "Private Balcony",
      "Servant Quarter",
      "Smart Home Ready",
      "2 Covered Parkings"
    ],
    highlight: true
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif md:text-5xl font-serif text-slate-900 mb-4">Transparent Pricing</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-slate-900/60">Choose the perfect home that fits your lifestyle and budget.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pricing.map((plan, index) => (
            <div 
              key={index} 
              className={`relative p-10 rounded-sm border-2 transition-all duration-500 ${
                plan.highlight 
                  ? 'border-amber-500 bg-slate-900 text-white shadow-2xl scale-105 z-10' 
                  : 'border-slate-900/10 bg-white text-slate-900 hover:border-slate-900/30'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-500 text-slate-900 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-serif font-bold mb-2">{plan.type}</h3>
              <p className={`${plan.highlight ? 'text-white/60' : 'text-slate-900/60'} mb-6`}>
                Area: {plan.size}
              </p>
              
              <div className="text-4xl font-serif font-serif font-bold mb-8">
                {plan.price}
                <span className="text-sm font-sans font-normal ml-1">Onwards</span>
              </div>
              
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center">
                    <Check className={`w-5 h-5 mr-3 ${plan.highlight ? 'text-amber-500' : 'text-slate-900'}`} />
                    <span className={plan.highlight ? 'text-white/80' : 'text-slate-900/80'}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-4 font-bold transition-all flex items-center justify-center ${
                  plan.highlight 
                    ? 'bg-amber-500 text-slate-900 hover:bg-white' 
                    : 'bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-900'
                }`}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Site Visit
              </button>
            </div>
          ))}
        </div>
        
        <p className="text-center mt-12 text-slate-900/40 text-sm italic">
          *Prices are subject to change. Government taxes and other charges extra as applicable.
        </p>
      </div>
    </section>
  );
}
