'use client';

import React from 'react';
import { ReviewItem } from '@/lib/siteConfig';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export default function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col justify-between h-full relative border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
      <div>
        {/* Rating Stars & Quote Icon */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            {[...Array(review.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <Quote className="w-6 h-6 text-slate-200" />
        </div>

        {/* Review Text */}
        <p className="text-sm text-slate-700 leading-relaxed mb-6 italic">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Author & Vehicle Metadata */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full ${review.avatarBg} text-white font-bold text-sm flex items-center justify-center shadow-inner`}>
            {review.author.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-slate-900 text-sm">{review.author}</span>
              {review.verified && (
                <span title="Verified Customer">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600 fill-blue-50" />
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 font-medium">{review.location}</p>
          </div>
        </div>

        <div className="text-right">
          <span className="inline-block text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 mb-0.5">
            {review.vehicle}
          </span>
          <p className="text-[10px] text-slate-400">{review.date}</p>
        </div>
      </div>
    </div>
  );
}
