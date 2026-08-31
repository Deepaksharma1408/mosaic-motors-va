'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG, SERVICES_CATALOG } from '@/lib/siteConfig';
import { useBooking } from '@/context/BookingContext';
import ServiceCard from '@/components/ServiceCard';
import ReviewCarousel from '@/components/ReviewCarousel';
import SocialFeed from '@/components/SocialFeed';
import MapEmbed from '@/components/MapEmbed';
import { 
  ShieldCheck, 
  Calendar, 
  Phone, 
  Wrench, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Award, 
  DollarSign, 
  Sparkles,
  Filter
} from 'lucide-react';

export default function HomePage() {
  const { openBooking } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Routine Maintenance',
    'Safety & Stopping',
    'Diagnostics & Electronics',
    'Drivetrain',
    'Wheels & Suspension'
  ];

  const filteredServices = SERVICES_CATALOG.filter(service => {
    if (selectedCategory === 'All') return true;
    return service.category === selectedCategory;
  });

  const whyChooseUs = [
    {
      icon: Award,
      title: "25+ Years Master Experience",
      desc: "Founded in 1999, our ASE Master-Certified technicians bring dealer-level precision without the premium dealership markup.",
      badge: "Master Techs"
    },
    {
      icon: DollarSign,
      title: "100% Transparent Digital Estimates",
      desc: "We send photo/video inspection reports straight to your phone. Clear upfront quotes with zero unexpected fees.",
      badge: "No Surprises"
    },
    {
      icon: ShieldCheck,
      title: "2-Year / 24k-Mile Warranty",
      desc: "Drive with absolute peace of mind across Northern Virginia. Every repair is backed by our comprehensive parts & labor guarantee.",
      badge: "Peace of Mind"
    },
    {
      icon: Clock,
      title: "Same-Day Turnaround & Courtesy Cars",
      desc: "Most maintenance and inspections are completed in under 90 minutes. Enjoy our comfortable Wi-Fi lounge or loaner options.",
      badge: "Fast Turnaround"
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO SECTION WITH FULL-WIDTH SPACIOUS CONTENT & 95% VISIBLE CUSTOM VIDEO */}
      <section className="relative min-h-[75vh] flex items-center pt-12 pb-20 lg:pt-16 lg:pb-24 overflow-hidden bg-slate-950 border-b border-slate-800">
        
        {/* Background Layer: 95% Opacity Bright Custom User Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-95 filter brightness-105 contrast-105"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>

          {/* Light Ambient Overlay Gradients for Perfect Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/50 to-slate-950/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-6">
            
            {/* Hero Text Content */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Trust Badge Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/25 text-amber-400 font-bold text-xs shadow-xl">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Falls Church&apos;s #1 Rated Auto Repair Facility Since 1999</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight drop-shadow-2xl">
                Dealer Quality Auto Care. <br />
                <span className="text-gradient-accent drop-shadow-xl">Honest Local Precision.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-bold drop-shadow-lg bg-slate-950/70 p-4 rounded-2xl backdrop-blur-md border border-white/20">
                Serving <strong>Falls Church, Arlington, and McLean</strong> for over 25 years. From VA State Safety Inspections to complex engine diagnostics and ceramic brake service — master mechanics servicing all makes & models.
              </p>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/25 bg-slate-950/70 px-4 rounded-2xl backdrop-blur-md border border-white/20">
                {SITE_CONFIG.stats.map((stat, i) => (
                  <div key={i} className="space-y-0.5">
                    <span className="text-2xl font-black text-white block drop-shadow-md">{stat.value}</span>
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => openBooking()}
                  className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-base shadow-2xl shadow-blue-600/60 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book an Appointment</span>
                </button>

                <a
                  href={`tel:${SITE_CONFIG.contact.phoneClean}`}
                  className="flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-slate-950/85 hover:bg-slate-900 text-white font-extrabold text-base border border-white/25 backdrop-blur-md shadow-xl transition-colors"
                >
                  <Phone className="w-5 h-5 text-blue-400" />
                  <span>Call {SITE_CONFIG.contact.phone}</span>
                </a>
              </div>

              {/* Features Micro List */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-white pt-2 drop-shadow-md">
                <span className="flex items-center gap-1.5 bg-slate-950/75 px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Same-Day Appointments
                </span>
                <span className="flex items-center gap-1.5 bg-slate-950/75 px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  All Makes & Models
                </span>
                <span className="flex items-center gap-1.5 bg-slate-950/75 px-3 py-1 rounded-full border border-white/20 backdrop-blur-md">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Official VA Safety Inspection
                </span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider border border-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-spin" style={{ animationDuration: '4s' }} />
            <span>The Mosaic Motors Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Northern Virginia Drivers Trust Us
          </h2>
          <p className="text-base text-slate-600">
            We built our reputation over 25 years on honesty, technical excellence, and treating every customer like family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ delay: idx * 0.1, duration: 0.35 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between border border-slate-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30">
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-bold text-blue-600">
                  <span>Verified Guarantee</span>
                  <CheckCircle2 className="w-3.5 h-3.5 ml-1.5 text-blue-600" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. INTERACTIVE FEATURED SERVICE SOLUTIONS SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-4 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
              <Filter className="w-3.5 h-3.5 text-blue-600" />
              <span>Interactive Service Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Featured Service Solutions
            </h2>
          </div>

          <Link
            href="/services"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-blue-600 transition-colors shadow-sm w-fit"
          >
            <span>View All 8 Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Interactive Category Filter Pills Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-slate-200/60 pt-2">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Dynamic Animated Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 4. GOOGLE REVIEWS CAROUSEL */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
              Customer Testimonials
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Real Reviews from Local Drivers
            </h2>
          </div>

          <ReviewCarousel />
        </div>
      </section>

      {/* 5. SOCIAL MEDIA FEED SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <SocialFeed />
      </section>

      {/* 6. LOCATION & MAP SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
            Visit Our Shop
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Conveniently Located in Falls Church
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Minutes from Route 7, I-66, and Falls Church City Center. Walk-ins welcome for state inspections.
          </p>
        </div>

        <MapEmbed />
      </section>

    </div>
  );
}
