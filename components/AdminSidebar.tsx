'use client';

import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  MessageSquareText, 
  Mail, 
  BarChart3, 
  Wrench, 
  Settings,
  ExternalLink
} from 'lucide-react';

interface AdminSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function AdminSidebar({ activeTab, setActiveTab }: AdminSidebarProps) {
  const menuItems = [
    { id: 'appointments', label: 'Appointments & Timeline', icon: CalendarCheck },
    { id: 'sms', label: 'SMS Log & Bulk SMS', icon: MessageSquareText },
    { id: 'email', label: 'Email Campaigns', icon: Mail },
    { id: 'analytics', label: 'Analytics Dashboard', icon: BarChart3 },
  ];

  return (
    <aside className="w-full lg:w-64 bg-slate-900 text-slate-300 p-6 flex flex-col justify-between rounded-3xl border border-slate-800 shrink-0">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 pb-6 border-b border-slate-800 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-600/30">
            <Wrench className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h4 className="font-extrabold text-white text-base tracking-tight">
              MOSAIC <span className="text-blue-400">ADMIN</span>
            </h4>
            <p className="text-[11px] text-slate-400 font-medium">Falls Church Shop OS</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="pt-6 border-t border-slate-800 space-y-3">
        <div className="p-3 bg-slate-800/60 rounded-xl text-xs text-slate-400">
          <p className="font-bold text-slate-200 mb-0.5">Frontend Preview Mode</p>
          <p className="text-[11px]">Backend API integrations disabled. Data runs on local state.</p>
        </div>

        <Link
          href="/"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors"
        >
          <span>Back to Live Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>
    </aside>
  );
}
