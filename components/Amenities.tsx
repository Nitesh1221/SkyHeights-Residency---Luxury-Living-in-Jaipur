'use client';

import Image from 'next/image';

const amenities = [
  {
    title: "Swimming Pool",
    image: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&q=80&w=800&h=600"
  },
  {
    title: "Modern Gym",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800&h=600"
  },
  {
    title: "Landscaped Garden",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800&h=600"
  },
  {
    title: "Children Play Area",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=800&h=600"
  },
  {
    title: "Covered Parking",
    image: "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&q=80&w=800&h=600"
  }
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-serif md:text-5xl font-serif mb-4">World-Class Amenities</h2>
            <p className="text-white/60 text-lg">
              Experience a lifestyle designed for comfort, luxury, and well-being with our meticulously planned amenities.
            </p>
          </div>
          <div className="w-24 h-1 bg-amber-500"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((item, index) => (
            <div 
              key={index} 
              className={`relative group overflow-hidden rounded-sm aspect-[4/3] ${index === 0 ? 'lg:col-span-2 lg:aspect-[21/9]' : ''}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-serif font-serif text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
