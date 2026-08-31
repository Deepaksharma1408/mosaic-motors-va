'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/lib/siteConfig';
import MapEmbed from '@/components/MapEmbed';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Car, 
  User, 
  MessageSquare,
  AlertTriangle
} from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState('General Question / Quote');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !message) return;

    setIsSubmitting(true);

    // // TODO: connect backend - POST /api/contact form handler & SendGrid notification email dispatch

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="space-y-16 pb-20 pt-8">
      
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-blue-50/80 via-slate-50 to-white py-12 px-4 md:px-8 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 shadow-xs text-blue-700 font-bold text-xs">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Falls Church Shop Desk • Direct Technicians Contact</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Contact Mosaic Motors VA
          </h1>

          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Have a question about a repair quote, state inspection availability, or diagnostic symptoms? Send us a message or call our desk directly.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Info Cards */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-8 bg-white border border-slate-200 shadow-xl">
            <div className="mb-6">
              <h3 className="text-2xl font-extrabold text-slate-900">
                Send Us a Message
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                We usually respond within 15 minutes during regular business hours.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 space-y-4"
              >
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-extrabold text-emerald-900">Message Received!</h4>
                <p className="text-xs text-slate-700 leading-relaxed max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>! Your inquiry regarding <strong>{vehicle || 'your vehicle'}</strong> has been routed to service manager Dave Miller. We will call or email you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setVehicle('');
                    setMessage('');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Your Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="e.g. Amanda Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        placeholder="(703) 555-0199"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        placeholder="amanda@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Vehicle (Year, Make, Model)
                    </label>
                    <div className="relative">
                      <Car className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        placeholder="e.g. 2021 BMW X5"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Topic / Service Request
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                    >
                      <option value="General Question / Quote">General Question / Quote</option>
                      <option value="VA State Inspection">VA State Inspection</option>
                      <option value="Brake System Repair">Brake System Repair</option>
                      <option value="Synthetic Oil Change">Synthetic Oil Change</option>
                      <option value="Engine Check Light Diagnostic">Engine Check Light Diagnostic</option>
                      <option value="Emergency Towing Inquiry">Emergency Towing Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Your Message / Repair Symptoms *
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your vehicle issues or question..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending Message...' : 'Submit Inquiry Now'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Business Info & Operating Hours Table */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Contact Card */}
            <div className="glass-card rounded-3xl p-6 bg-slate-900 text-white border border-slate-800 space-y-4">
              <h4 className="text-xl font-extrabold text-white">Direct Shop Contacts</h4>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-white">{SITE_CONFIG.address.formatted}</span>
                    <span className="text-xs text-slate-400">Falls Church, VA 22046</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                  <div>
                    <a href={`tel:${SITE_CONFIG.contact.phoneClean}`} className="font-extrabold text-white hover:text-blue-400 text-base">
                      {SITE_CONFIG.contact.phone}
                    </a>
                    <span className="text-xs text-slate-400 block">Desk Line</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                  <div>
                    <a href={`mailto:${SITE_CONFIG.contact.email}`} className="font-semibold text-slate-200 hover:text-white text-xs">
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Emergency Towing Box */}
              <div className="p-4 rounded-2xl bg-amber-950/80 border border-amber-800 text-xs space-y-1">
                <div className="flex items-center gap-2 text-amber-400 font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>After-Hours Emergency Towing</span>
                </div>
                <p className="text-slate-300">
                  Call our 24/7 towing partner: <strong className="text-white">{SITE_CONFIG.contact.emergencyPhone}</strong>. Vehicles dropped off in our lot are secured.
                </p>
              </div>
            </div>

            {/* Hours Table Card */}
            <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <h4 className="font-extrabold text-slate-900 text-base">Shop Hours</h4>
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Open Today</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                {SITE_CONFIG.hours.map((h, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-slate-100 text-slate-600">
                    <span className="font-semibold">{h.days}</span>
                    <span className="font-bold text-slate-900">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Map Embed Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <MapEmbed />
      </section>

    </div>
  );
}
