'use client';

import React from 'react';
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
  Sparkles
} from 'lucide-react';

interface ServiceCardProps {
  service: ServiceItem;
  compact?: boolean;
}

export default function ServiceCard({ service, compact = false }: ServiceCardProps) {
  const { openBooking } = useBooking();

  // Helper to resolve icon component dynamically
  const renderIcon = (name: string) => {
    const props = { className: "w-6 h-6 text-blue-600" };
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between relative group"
    >
      {/* Popular Badge if applicable */}
      {service.isPopular && (
        <div className="absolute -top-3 right-6 bg-gradient-navy text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1 border border-slate-700">
          <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span>Most Requested</span>
        </div>
      )}

      <div>
        {/* Card Header: Icon & Category */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
            {renderIcon(service.iconName)}
          </div>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
            {service.category}
          </span>
        </div>

        {/* Title & Short Description */}
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
          {service.title}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          {service.shortDesc}
        </p>

        {/* Key Features List */}
        {!compact && (
          <ul className="space-y-2 mb-6 text-xs text-slate-700">
            {service.features.slice(0, 3).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Card Footer: Pricing, Est Time & CTA */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-2">
        <div>
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
            Starting at
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-slate-900">{service.startingPrice}</span>
            <span className="text-xs text-slate-400 font-medium">/ service</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1 text-[11px] text-slate-500 font-medium bg-slate-100 px-2 py-1 rounded">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>{service.estimatedTime}</span>
          </div>

          <button
            onClick={() => openBooking(service.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20 group-hover:shadow-blue-600/35 transition-all transform active:scale-95"
          >
            <span>Book</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
