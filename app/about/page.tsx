'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG, MOCK_TEAM } from '@/lib/siteConfig';
import { useBooking } from '@/context/BookingContext';
import { 
  ShieldCheck, 
  Award, 
  Wrench, 
  Clock, 
  CheckCircle2, 
  Users, 
  Sparkles,
  Calendar,
  Phone
} from 'lucide-react';

export default function AboutPage() {
  const { openBooking } = useBooking();

  return (
    <div className="space-y-20 pb-20 pt-8">
      
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-blue-50/80 via-slate-50 to-white py-12 px-4 md:px-8 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 shadow-xs text-blue-700 font-bold text-xs">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Established 1999 • 25+ Years in Falls Church, VA</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Our Story & Master Mechanics
          </h1>

          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Built on a pledge of dealership precision without dealership markup. Learn how Dave Miller and the Mosaic Motors team became Northern Virginia&apos;s most trusted independent auto repair facility.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Wrench className="w-4 h-4" />
              <span>25 Years of Excellence</span>
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              From a 2-Bay Garage to Falls Church&apos;s Leading Independent Service Center
            </h2>

            <p className="text-slate-600 leading-relaxed text-sm">
              In 1999, Dave Miller opened Mosaic Motors with a single goal: to provide Northern Virginia drivers with honest, transparent, dealer-level vehicle diagnostics and repairs. Over the past 25 years, our shop has grown into a state-of-the-art facility equipped with 3D laser alignment systems, advanced ECU scanners, and high-voltage EV diagnostic rigs.
            </p>

            <p className="text-slate-600 leading-relaxed text-sm">
              Whether you drive a brand-new European sports car, a hybrid commuter, or a heavy-duty work truck — our master technicians diagnose the root cause accurately, back every job with a 2-Year warranty, and keep you informed via digital SMS inspection reports.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-100">
                <span className="text-2xl font-black text-blue-900 block">18,500+</span>
                <span className="text-xs font-bold text-slate-600">Vehicles Serviced</span>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-100">
                <span className="text-2xl font-black text-emerald-900 block">4.9 / 5.0</span>
                <span className="text-xs font-bold text-slate-600">Google Rating</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1000&q=80"
                alt="Mosaic Motors Workshop Facility"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-900/20" />
            </div>
          </div>

        </div>
      </section>

      {/* Certifications Row */}
      <section className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-1">
              Verified Credentials
            </span>
            <h3 className="text-2xl font-extrabold">Official Certifications & Partnerships</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONFIG.certifications.map((cert, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-amber-400 shrink-0" />
                <span className="text-xs font-bold text-slate-200">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Mechanics Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block">
            Meet Our Experts
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900">
            ASE Master Certified Technicians
          </h2>
          <p className="text-sm text-slate-600">
            Our team undergoes over 80 hours of annual advanced training to stay ahead of modern vehicle technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_TEAM.map((member) => (
            <div key={member.id} className="glass-card rounded-3xl overflow-hidden border border-slate-200 group flex flex-col justify-between">
              <div>
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-400">
                    {member.experience}
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-xl font-extrabold text-slate-900">{member.name}</h4>
                  <p className="text-xs font-bold text-blue-600 mb-2">{member.role}</p>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{member.bio}</p>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Certifications:</span>
                    {member.certifications.map((c, i) => (
                      <span key={i} className="inline-block bg-slate-100 text-slate-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-md mr-1.5 mb-1">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-600">Specialty:</span>
                <span className="font-extrabold text-blue-900">{member.specialty}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="glass-card rounded-3xl p-8 bg-blue-600 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-2xl font-extrabold text-white">Experience The Mosaic Motors Difference</h3>
            <p className="text-xs text-blue-100 mt-1">Book your service online in under 2 minutes or call our Falls Church desk.</p>
          </div>
          <button
            onClick={() => openBooking()}
            className="px-6 py-3.5 rounded-2xl bg-white text-blue-700 font-extrabold text-sm shadow-md hover:bg-blue-50 transition-colors shrink-0"
          >
            Schedule Service Now
          </button>
        </div>
      </section>

    </div>
  );
}
