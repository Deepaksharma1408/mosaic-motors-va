'use client';

import React from 'react';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { MapPin, Navigation, Phone, ExternalLink, ShieldCheck } from 'lucide-react';

export default function MapEmbed() {
  // // TODO: connect backend - Replace mock styled map canvas with live Google Maps Embed API or Mapbox GL React Component

  return (
    <div className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 group">
      {/* Mock Map Visual Canvas */}
      <div 
        className="w-full h-full bg-slate-200 relative bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.01]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80')`,
        }}
      >
        {/* Subtle Map Overlay Tint */}
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />

        {/* Floating Custom Location Card Overlay */}
        <div className="absolute top-6 left-6 z-10 max-w-sm bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-slate-200 animate-in fade-in zoom-in duration-300">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Master Shop Location</span>
          </div>

          <h4 className="text-lg font-extrabold text-slate-900 mb-1">
            {SITE_CONFIG.name}
          </h4>

          <p className="text-xs text-slate-600 mb-3 leading-relaxed">
            {SITE_CONFIG.address.formatted}
          </p>

          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Shop Hours:</span>
              <span className="font-semibold text-slate-800">Mon-Fri 7:30AM - 6:00PM</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Phone:</span>
              <a href={`tel:${SITE_CONFIG.contact.phoneClean}`} className="font-bold text-blue-600 hover:underline">
                {SITE_CONFIG.contact.phone}
              </a>
            </div>
          </div>

          <a
            href={SITE_CONFIG.address.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
        </div>

        {/* Center Animated Map Pin */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-2xl shadow-blue-600/80 border-4 border-white animate-bounce">
              <MapPin className="w-6 h-6 fill-white text-blue-600" />
            </div>
            <div className="w-8 h-2 bg-slate-900/60 rounded-full blur-xs mx-auto mt-1" />
          </div>
          <div className="mt-2 bg-slate-900 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg border border-slate-700">
            Mosaic Motors VA
          </div>
        </div>

        {/* Bottom Map Badge */}
        <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1.5">
          <Phone className="w-3 h-3 text-blue-400" />
          <span>Falls Church, VA (25+ Years Experience)</span>
        </div>
      </div>
    </div>
  );
}
