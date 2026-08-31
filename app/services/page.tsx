'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SERVICES_CATALOG, SITE_CONFIG } from '@/lib/siteConfig';
import ServiceCard from '@/components/ServiceCard';
import { useBooking } from '@/context/BookingContext';
import { 
  Wrench, 
  Search, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Phone, 
  Calendar, 
  Sparkles,
  HelpCircle
} from 'lucide-react';

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { openBooking } = useBooking();

  const categories = [
    'All',
    'Routine Maintenance',
    'Safety & Stopping',
    'Diagnostics & Electronics',
    'Drivetrain',
    'Comfort',
    'Wheels & Suspension',
    'Electrical',
    'Compliance & Safety'
  ];

  const filteredServices = SERVICES_CATALOG.filter((service) => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesQuery = 
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.fullDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-16 pb-20 pt-8">
      
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-blue-50/80 via-slate-50 to-white py-12 px-4 md:px-8 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 shadow-xs text-blue-700 font-bold text-xs">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Master ASE Technicians • All Makes & Models Serviced</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Complete Auto Repair Catalog
          </h1>

          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            From official Virginia State Inspections and synthetic oil changes to complex transmission flushes and 3D laser alignment. Upfront digital pricing with zero hidden fees.
          </p>

          {/* Search & Category Filter */}
          <div className="pt-6 max-w-xl mx-auto space-y-4">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                placeholder="Search services (e.g. brakes, oil, AC, inspection)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-200 shadow-sm text-slate-900 text-sm font-semibold focus:outline-none focus:border-blue-600"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {categories.slice(0, 6).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Detailed Service Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <HelpCircle className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-xl font-bold text-slate-800">No matching services found</h3>
            <p className="text-sm text-slate-500">Try searching for &quot;oil&quot;, &quot;brakes&quot;, &quot;inspection&quot; or clear your filters.</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-2 px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </section>

      {/* SEO Content Block & Warranty CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="glass-card rounded-3xl p-8 bg-slate-900 text-white border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/80 text-blue-300 text-xs font-bold border border-blue-700">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>2-Year / 24,000-Mile Nationwide Parts & Labor Warranty</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Don't See What You're Looking For?
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              We service all domestic, European, and Asian vehicles including BMW, Audi, Mercedes-Benz, Porsche, Subaru, Toyota, Honda, Ford, and Lexus. Our master technicians handle custom engine performance modifications, suspension upgrades, and pre-purchase vehicle inspections.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <button
              onClick={() => openBooking()}
              className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Custom Service</span>
            </button>

            <a
              href={`tel:${SITE_CONFIG.contact.phoneClean}`}
              className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-blue-400" />
              <span>Speak to Master Tech ({SITE_CONFIG.contact.phone})</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
