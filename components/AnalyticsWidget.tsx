'use client';

import React from 'react';
import { MOCK_ANALYTICS } from '@/lib/siteConfig';
import { 
  TrendingUp, 
  Users, 
  CalendarCheck, 
  Clock, 
  ArrowUpRight, 
  BarChart2, 
  PieChart, 
  Globe
} from 'lucide-react';

export default function AnalyticsWidget() {
  // // TODO: connect backend - Connect Google Analytics 4 (GA4) Data API or Plausible Analytics SDK

  return (
    <div className="space-y-8">
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Monthly Visits */}
        <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Site Visits
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{MOCK_ANALYTICS.monthlyVisits.toLocaleString()}</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
              +18.4%
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">vs. previous 30 days (GA4 Metrics)</p>
        </div>

        {/* Card 2: Appointment Conversion Rate */}
        <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Booking Conversion
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{MOCK_ANALYTICS.conversionRate}</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
              +3.2%
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Completed booking funnel actions</p>
        </div>

        {/* Card 3: Avg Booking Speed */}
        <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Avg Time to Book
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{MOCK_ANALYTICS.avgBookingTime}</span>
            <span className="text-xs font-bold text-blue-600 flex items-center">Fast UX</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Seamless 4-step wizard performance</p>
        </div>

        {/* Card 4: Google Rating */}
        <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Google Reputation
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">4.9 ★</span>
            <span className="text-xs font-bold text-purple-600">240+ Reviews</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Falls Church top-rated shop</p>
        </div>

      </div>

      {/* Visual SVG Metric Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Traffic & Bookings Trend */}
        <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-blue-600" />
              <h4 className="font-extrabold text-slate-900 text-lg">
                Weekly Traffic & Bookings Volume
              </h4>
            </div>
            <span className="text-xs text-slate-400 font-semibold">Last 7 Days</span>
          </div>

          {/* SVG Bar Chart Visualization */}
          <div className="space-y-4">
            <div className="h-48 flex items-end justify-between gap-3 px-2 pt-6">
              {[
                { day: 'Mon', visits: 680, bookings: 84 },
                { day: 'Tue', visits: 740, bookings: 98 },
                { day: 'Wed', visits: 890, bookings: 120 },
                { day: 'Thu', visits: 810, bookings: 110 },
                { day: 'Fri', visits: 950, bookings: 145 },
                { day: 'Sat', visits: 520, bookings: 76 },
                { day: 'Sun', visits: 230, bookings: 18 },
              ].map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1 h-full">
                    {/* Visits Bar */}
                    <div 
                      style={{ height: `${(item.visits / 1000) * 100}%` }}
                      className="w-1/2 bg-blue-600 rounded-t-md group-hover:bg-blue-700 transition-all relative"
                    >
                      <span className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow pointer-events-none transition-opacity">
                        {item.visits}
                      </span>
                    </div>
                    {/* Bookings Bar */}
                    <div 
                      style={{ height: `${(item.bookings / 150) * 100}%` }}
                      className="w-1/2 bg-emerald-500 rounded-t-md group-hover:bg-emerald-600 transition-all"
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-600 mt-2">{item.day}</span>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 pt-4 border-t border-slate-100 text-xs font-bold text-slate-600">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-blue-600" />
                <span>Site Visitors</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-emerald-500" />
                <span>Appointments Booked</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 2: Top Requested Services Breakdown */}
        <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
            <div className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-purple-600" />
              <h4 className="font-extrabold text-slate-900 text-lg">
                Top Requested Auto Services
              </h4>
            </div>
            <span className="text-xs text-slate-400 font-semibold">Share %</span>
          </div>

          <div className="space-y-5">
            {MOCK_ANALYTICS.topServices.map((srv, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-800">
                  <span>{srv.name}</span>
                  <span className="text-blue-600">{srv.percent}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${srv.percent}%` }}
                    className={`h-full rounded-full transition-all duration-500 ${
                      idx === 0 ? 'bg-blue-600' :
                      idx === 1 ? 'bg-emerald-500' :
                      idx === 2 ? 'bg-amber-500' : 'bg-purple-600'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-3 bg-slate-50 rounded-xl text-xs text-slate-500 border border-slate-200">
            <p className="font-bold text-slate-800 mb-0.5">VA State Inspection leads conversions</p>
            <p className="text-[11px]">32% of all booked appointments originate from safety inspection search intent in Falls Church.</p>
          </div>
        </div>

      </div>

      <div className="p-4 bg-slate-900 text-white rounded-2xl text-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-400" />
          <span>Real-time visitor tracking placeholder</span>
        </div>
        <span className="text-slate-400">// TODO: connect backend - Google Analytics 4 Measurement Protocol</span>
      </div>
    </div>
  );
}
