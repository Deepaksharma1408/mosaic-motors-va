'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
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
  Sparkles
} from 'lucide-react';

export default function HomePage() {
  const { openBooking } = useBooking();

  const topServices = SERVICES_CATALOG.slice(0, 6);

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
      
      {/* 1. HERO SECTION WITH HIGH-RELIABILITY BACKGROUND VIDEO */}
      <section className="relative min-h-[70vh] flex items-center pt-12 pb-20 lg:pt-16 lg:pb-24 overflow-hidden bg-slate-950 border-b border-slate-800">
        
        {/* Background Video Layer (Autoplay, Loop, Muted, with Poster Fallback) */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80"
            className="w-full h-full object-cover opacity-45 filter contrast-125 brightness-90"
          >
            <source 
              src="https://cdn.coverr.co/videos/coverr-car-mechanic-working-on-a-car-5412/1080p.mp4" 
              type="video/mp4" 
            />
            <source 
              src="https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-mechanic-working-on-a-car-engine-42722-large.mp4" 
              type="video/mp4" 
            />
          </video>

          {/* Fallback Workshop Background Image in case video is blocked */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80')`
            }}
          />

          {/* Luxury Ambient Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-blue-950/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/70" />
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text Column */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Trust Badge Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-400 font-bold text-xs shadow-lg">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Falls Church&apos;s #1 Rated Auto Repair Facility Since 1999</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
                Dealer Quality Auto Care. <br />
                <span className="text-gradient-accent">Honest Local Precision.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
                Serving <strong>Falls Church, Arlington, and McLean</strong> for over 25 years. From VA State Safety Inspections to complex engine diagnostics and ceramic brake service — master mechanics servicing all makes & models.
              </p>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10">
                {SITE_CONFIG.stats.map((stat, i) => (
                  <div key={i} className="space-y-0.5">
                    <span className="text-2xl font-black text-white block">{stat.value}</span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => openBooking()}
                  className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-base shadow-xl shadow-blue-600/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book an Appointment</span>
                </button>

                <a
                  href={`tel:${SITE_CONFIG.contact.phoneClean}`}
                  className="flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-base border border-white/20 backdrop-blur-md shadow-md transition-colors"
                >
                  <Phone className="w-5 h-5 text-blue-400" />
                  <span>Call {SITE_CONFIG.contact.phone}</span>
                </a>
              </div>

              {/* Features Micro List */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-300 pt-2">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Same-Day Appointments
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  All Makes & Models
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Official VA Safety Inspection
                </span>
              </div>
            </motion.div>

            {/* Hero Live Workshop Video Showcase Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 aspect-[4/3] group bg-slate-950">
                {/* Foreground Video Loop with Image Poster Fallback */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80"
                  className="w-full h-full object-cover"
                >
                  <source 
                    src="https://cdn.coverr.co/videos/coverr-car-mechanic-working-on-a-car-5412/1080p.mp4" 
                    type="video/mp4" 
                  />
                  <source 
                    src="https://assets.mixkit.co/videos/preview/mixkit-mechanic-inspecting-a-car-engine-42721-large.mp4" 
                    type="video/mp4" 
                  />
                </video>

                {/* Fallback Workshop Image */}
                <img
                  src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80"
                  alt="Mosaic Motors Master Bay"
                  className="w-full h-full object-cover absolute inset-0 -z-10"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                {/* Top Live Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-white border border-slate-700 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live Workshop Feed</span>
                </div>

                {/* Floating Overlay Info Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl text-slate-900">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md">
                        <Wrench className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900">Master Diagnostic Bay</h4>
                        <p className="text-xs text-slate-500 font-medium">104 E Broad St, Falls Church, VA</p>
                      </div>
                    </div>
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider border border-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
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
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between"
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

      {/* 3. SERVICES PREVIEW GRID */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-1">
              Complete Auto Care
            </span>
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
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
