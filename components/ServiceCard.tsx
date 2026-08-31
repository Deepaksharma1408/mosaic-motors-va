'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ServiceItem } from '@/lib/siteConfig';
import { useBooking } from '@/context/BookingContext';
import { 
  Droplets, 
  Disc, 
  Cpu, 
  Cog, 
  Thermometer, 
  Compass, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Check, 
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Info
} from 'lucide-react';

interface ServiceCardProps {
  service: ServiceItem;
  compact?: boolean;
}

export default function ServiceCard({ service, compact = false }: ServiceCardProps) {
  const { openBooking } = useBooking();
  const [showDetails, setShowDetails] = useState(false);

  // Helper to resolve icon component dynamically
  const renderIcon = (name: string) => {
    const props = { className: "w-5 h-5 text-white" };
    switch (name) {
      case 'Droplets': return <Droplets {...props} />;
      case 'Disc': return <Disc {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'Cog': return <Cog {...props} />;
      case 'Thermometer': return <Thermometer {...props} />;
      case 'Compass': return <Compass {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      default: return <ShieldCheck {...props} />;
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.35, type: 'spring', stiffness: 280 }}
      className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between relative group border border-slate-200 hover:border-blue-500 shadow-sm hover:shadow-2xl hover:shadow-blue-600/15 transition-all duration-300 bg-white"
    >
      {/* 1. TOP REPAIR IMAGE BANNER WITH OVERLAYS */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
        <img
          src={service.image}
          alt={`${service.title} at Mosaic Motors VA`}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        {/* Category Pill Overlay */}
        <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-white border border-white/20 shadow-md">
          {service.category}
        </div>

        {/* Popular Badge Overlay */}
        {service.isPopular && (
          <div className="absolute top-3 right-3 bg-gradient-navy text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 border border-slate-700 animate-pulse" style={{ animationDuration: '3s' }}>
            <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span>Popular</span>
          </div>
        )}

        {/* Icon Floating Badge - Positioned safely inside banner */}
        <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-blue-600/90 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-lg group-hover:bg-slate-900 group-hover:scale-110 transition-all duration-300">
          {renderIcon(service.iconName)}
        </div>
      </div>

      {/* 2. CARD CONTENT BODY */}
      <div className="p-6 pt-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Service Title */}
          <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
            {service.title}
          </h3>

          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            {service.shortDesc}
          </p>

          {/* Key Features List */}
          {!compact && (
            <ul className="space-y-2 mb-4 text-xs text-slate-700">
              {service.features.slice(0, showDetails ? service.features.length : 3).map((feat, idx) => (
                <motion.li 
                  key={idx} 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-start gap-2"
                >
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span className="font-medium text-slate-800">{feat}</span>
                </motion.li>
              ))}
            </ul>
          )}

          {/* Interactive Expand Specs Toggle */}
          {service.features.length > 3 && !compact && (
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="text-[11px] font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 mb-4 transition-colors"
            >
              <Info className="w-3 h-3 text-blue-500" />
              <span>{showDetails ? 'Hide Full Checklist' : `View All ${service.features.length} Service Features`}</span>
              {showDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          )}
        </div>

        {/* Card Footer: Pricing, Est Time & Booking CTA */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-2">
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Starting at
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900">{service.startingPrice}</span>
              <span className="text-[11px] text-slate-400 font-semibold">/ service</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 text-[11px] text-slate-600 font-bold bg-slate-100 px-2.5 py-1.5 rounded-xl border border-slate-200">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>{service.estimatedTime}</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openBooking(service.id)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 group-hover:shadow-blue-600/50 transition-all"
            >
              <span>Book</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
