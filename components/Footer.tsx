'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { useBooking } from '@/context/BookingContext';
import { 
  Wrench, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Send,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

export default function Footer() {
  const { openBooking } = useBooking();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    // // TODO: connect backend - Connect SendGrid / Mailchimp API to register email newsletter subscriber
    console.log('Newsletter subscription submitted:', newsletterEmail);
    setNewsletterSubmitted(true);
    setTimeout(() => {
      setNewsletterSubmitted(false);
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-10 border-t border-slate-800 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
                <Wrench className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-tight">
                  MOSAIC<span className="text-blue-400">MOTORS</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest ml-1.5 px-1.5 py-0.5 rounded bg-blue-900 text-blue-300">
                  VA
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              Serving Falls Church and Northern Virginia since 1999. Dealer-level diagnostics, master ASE technicians, and 100% transparent auto repair services.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700 w-fit">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>25+ Years Experience • 2-Year Warranty</span>
            </div>

            {/* Social Icons with Inline SVGs */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href={SITE_CONFIG.socials.googleMyBusiness}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-blue-600 text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1 transition-all"
              >
                <span>Google Business</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide uppercase text-xs">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors">Home Page</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-400 transition-colors">All Auto Services</Link>
              </li>
              <li>
                <button onClick={() => openBooking()} className="hover:text-blue-400 transition-colors text-left">
                  Book Appointment Online
                </button>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-blue-400 transition-colors">Workshop & Gallery</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">About Our Shop & Team</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition-colors">Contact Us & Location</Link>
              </li>
              <li>
                <Link href="/admin" className="text-amber-400 hover:underline transition-colors font-medium">
                  Admin Panel Preview
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours & Location */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide uppercase text-xs">
              Shop Hours & Location
            </h4>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">{SITE_CONFIG.address.formatted}</p>
                  <p className="text-xs text-slate-400">Near City Center, Falls Church</p>
                </div>
              </div>

              <div className="space-y-1 pt-1">
                {SITE_CONFIG.hours.map((h, i) => (
                  <div key={i} className="flex justify-between text-xs py-1 border-b border-slate-800/60 text-slate-400">
                    <span>{h.days}</span>
                    <span className="font-semibold text-slate-200">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold text-emerald-400">Open Today • Walk-ins Welcome</span>
              </div>
            </div>
          </div>

          {/* Column 4: Direct Contact & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide uppercase text-xs">
              Get In Touch & Offers
            </h4>

            <div className="space-y-2 text-sm">
              <a 
                href={`tel:${SITE_CONFIG.contact.phoneClean}`}
                className="flex items-center gap-2 text-white font-bold text-lg hover:text-blue-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </a>

              <a 
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
            </div>

            {/* Newsletter Form */}
            <div className="pt-2">
              <p className="text-xs text-slate-400 mb-2">
                Subscribe for maintenance reminders & seasonal discount coupons.
              </p>
              {newsletterSubmitted ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed! Check your inbox for 10% off.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shrink-0 flex items-center justify-center"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Falls Church, Virginia</span>
            <span>•</span>
            <span>All Makes & Models Serviced</span>
            <span>•</span>
            <Link href="/admin" className="text-slate-400 hover:text-white">Admin Dashboard</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
