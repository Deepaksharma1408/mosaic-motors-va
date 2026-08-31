'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GalleryLightbox, { GalleryItem } from '@/components/GalleryLightbox';
import { useBooking } from '@/context/BookingContext';
import { ShieldCheck, Tag, ZoomIn, Calendar, Wrench } from 'lucide-react';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const { openBooking } = useBooking();

  const galleryItems: GalleryItem[] = [
    {
      id: 'g1',
      title: 'BMW M3 3D Laser Alignment & Suspension Tuning',
      category: 'Brakes & Suspension',
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
      description: 'Full 4-wheel alignment setup on our Hunter 3D laser system. Adjusted camber and toe for optimal track handling and highway stability.',
      vehicle: '2019 BMW M3 Competition',
      date: 'Aug 2026'
    },
    {
      id: 'g2',
      title: 'Porsche 911 Carrera Ceramic Brake Overhaul',
      category: 'Brakes & Suspension',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
      description: 'Replaced front and rear slotted rotors with OEM ceramic pads, flushed high-performance brake fluid, and calibrated ABS sensors.',
      vehicle: '2022 Porsche 911 Carrera',
      date: 'Aug 2026'
    },
    {
      id: 'g3',
      title: 'Audi Q7 ECU Computer Diagnostics & Misfire Fix',
      category: 'Engine & Diagnostics',
      image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80',
      description: 'Extracted live ECU diagnostic data to locate a faulty ignition coil on cylinder 3. Installed OEM plugs and verified emissions readiness.',
      vehicle: '2020 Audi Q7 3.0T',
      date: 'Jul 2026'
    },
    {
      id: 'g4',
      title: 'Subaru Outback Climate Control & AC Compressor Service',
      category: 'Engine & Diagnostics',
      image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80',
      description: 'Recharged R134a refrigerant, replaced worn compressor clutch belt, and completed UV dye pressure leak test.',
      vehicle: '2019 Subaru Outback',
      date: 'Jul 2026'
    },
    {
      id: 'g5',
      title: 'Classic Mustang Restomod Engine Bay Restoration',
      category: 'Classic & Luxury',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
      description: 'Complete wiring harness refresh, carburetor tuning, and cooling system upgrade for summer cruising.',
      vehicle: '1967 Ford Mustang Fastback',
      date: 'Jun 2026'
    },
    {
      id: 'g6',
      title: 'Falls Church Shop Master Diagnostic Bays',
      category: 'Facility & Bays',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      description: 'Our clean 6-bay facility at 104 E Broad St equipped with hydraulic lifts, exhaust extraction, and digital inspection kiosks.',
      vehicle: 'Mosaic Motors Facility',
      date: '2026'
    }
  ];

  const categories = ['All', 'Engine & Diagnostics', 'Brakes & Suspension', 'Classic & Luxury', 'Facility & Bays'];

  const filteredItems = galleryItems.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div className="space-y-16 pb-20 pt-8">
      
      {/* Header */}
      <section className="bg-gradient-to-b from-blue-50/80 via-slate-50 to-white py-12 px-4 md:px-8 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 shadow-xs text-blue-700 font-bold text-xs">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Master Craftsmanship • Falls Church Workshop Portfolio</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Repair & Performance Gallery
          </h1>

          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Take a look inside our 6-bay diagnostic facility and browse recent repair projects, suspension alignments, and engine restorations.
          </p>

          {/* Filter Pills */}
          <div className="pt-4 flex items-center justify-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry / Grid Container */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => setActiveItem(item)}
              className="glass-card rounded-3xl overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300 border border-slate-200"
            >
              <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 text-blue-600 flex items-center justify-center shadow-lg">
                    <ZoomIn className="w-6 h-6" />
                  </div>
                </div>

                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-white border border-slate-700">
                  {item.category}
                </div>
              </div>

              <div className="p-6 bg-white space-y-2">
                <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-blue-600 transition-colors line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span>🚘 {item.vehicle}</span>
                  <span className="text-blue-600 font-bold group-hover:underline">View Specs →</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <GalleryLightbox
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onBookService={() => openBooking()}
      />

    </div>
  );
}
