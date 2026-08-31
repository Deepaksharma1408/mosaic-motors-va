'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Wrench, ShieldCheck, Tag, Calendar } from 'lucide-react';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  vehicle: string;
  date: string;
}

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  onBookService?: (serviceTitle: string) => void;
}

export default function GalleryLightbox({ item, onClose, onBookService }: GalleryLightboxProps) {
  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
        >
          {/* Image Side */}
          <div className="relative bg-slate-900 flex items-center justify-center min-h-[300px] md:min-h-[450px]">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white border border-slate-700 flex items-center gap-1.5">
              <Tag className="w-3 h-3 text-blue-400" />
              <span>{item.category}</span>
            </div>
          </div>

          {/* Details Side */}
          <div className="p-8 flex flex-col justify-between bg-white overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                  Mosaic Motors Project Showcase
                </span>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  aria-label="Close Lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                {item.title}
              </h3>

              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-lg">
                  🚘 {item.vehicle}
                </span>
                <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {item.description}
              </p>

              <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-100 space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>Verified Master Technician Service</span>
                </div>
                <p className="text-xs text-slate-600">
                  All repairs performed at our Falls Church location using OEM parts and backed by our 2-Year / 24,000-mile warranty.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex gap-3">
              <button
                onClick={() => {
                  onClose();
                  if (onBookService) onBookService(item.title);
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Wrench className="w-4 h-4" />
                <span>Book Similar Service</span>
              </button>

              <button
                onClick={onClose}
                className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
