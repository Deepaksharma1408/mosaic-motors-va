'use client';

import React, { useState } from 'react';
import { MOCK_SMS_LOGS, SmsLogEntry } from '@/lib/siteConfig';
import { 
  MessageSquareText, 
  Send, 
  CheckCircle2, 
  Clock, 
  User, 
  Sparkles,
  Users,
  AlertCircle
} from 'lucide-react';

export default function SmsLogPanel() {
  const [logs, setLogs] = useState<SmsLogEntry[]>(MOCK_SMS_LOGS);
  const [bulkText, setBulkText] = useState('');
  const [targetAudience, setTargetAudience] = useState('all-customers');
  const [bulkNotice, setBulkNotice] = useState<string | null>(null);

  const recipientCounts: Record<string, number> = {
    'all-customers': 1420,
    'due-service': 340,
    'inspection-expiring': 185,
    'vip-loyalty': 95,
  };

  const handleSendBulkSms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkText.trim()) return;

    // // TODO: connect backend - Trigger Twilio Messaging Service Batch API (POST /api/sms/campaign)
    const count = recipientCounts[targetAudience] || 500;
    setBulkNotice(`Mock Campaign Sent! Successfully dispatched SMS blast to ${count} customers.`);
    
    // Add entry to logs
    const newLog: SmsLogEntry = {
      id: `sms-bulk-${Date.now()}`,
      appointmentId: 'BULK-CAMPAIGN',
      customerName: `Bulk Broadcast (${count} recipients)`,
      direction: 'outbound',
      message: bulkText,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Delivered'
    };

    setLogs(prev => [newLog, ...prev]);
    setBulkText('');

    setTimeout(() => setBulkNotice(null), 5000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left 2 Columns: Live SMS Text Log Stream */}
      <div className="lg:col-span-2 glass-card rounded-3xl p-6 bg-white border border-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <MessageSquareText className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Automated SMS Activity Log
              </span>
            </div>
            <h4 className="text-xl font-extrabold text-slate-900">
              Live Twilio Dispatch Stream
            </h4>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {logs.length} Log Entries
          </span>
        </div>

        {/* SMS Message Log Stream */}
        <div className="space-y-4 max-h-[440px] overflow-y-auto pr-2">
          {logs.map((log) => (
            <div
              key={log.id}
              className={`p-4 rounded-2xl border text-xs leading-relaxed transition-all ${
                log.direction === 'outbound'
                  ? 'bg-blue-50/70 border-blue-200 text-slate-800'
                  : 'bg-emerald-50/70 border-emerald-200 text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                    log.direction === 'outbound'
                      ? 'bg-blue-600 text-white'
                      : 'bg-emerald-600 text-white'
                  }`}>
                    {log.direction}
                  </span>
                  <span className="font-extrabold text-slate-900 text-sm">
                    {log.customerName}
                  </span>
                  {log.appointmentId !== 'BULK-CAMPAIGN' && (
                    <span className="text-[10px] font-bold text-slate-400">
                      ({log.appointmentId})
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-semibold">
                  <Clock className="w-3 h-3" />
                  <span>{log.timestamp}</span>
                </div>
              </div>

              <p className="bg-white/80 p-3 rounded-xl border border-slate-200/80 font-mono text-[11px]">
                {log.message}
              </p>

              <div className="mt-2 flex items-center justify-between text-[10px] font-bold text-slate-500">
                <span className="flex items-center gap-1 text-emerald-600">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Status: {log.status}</span>
                </span>
                <span className="text-slate-400">// TODO: connect backend - Twilio Webhook</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Bulk SMS Campaign Composer */}
      <div className="glass-card rounded-3xl p-6 bg-slate-900 text-white border border-slate-800 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Bulk SMS Campaign Studio
            </span>
          </div>

          <h4 className="text-lg font-extrabold text-white mb-2">
            Dispatch SMS Broadcast
          </h4>
          <p className="text-xs text-slate-400 mb-6 leading-relaxed">
            Compose and broadcast maintenance reminders, seasonal specials, or inspection alerts to customer segments.
          </p>

          {bulkNotice && (
            <div className="mb-4 p-3 bg-emerald-950 text-emerald-300 rounded-xl border border-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{bulkNotice}</span>
            </div>
          )}

          <form onSubmit={handleSendBulkSms} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Target Audience Segment:
              </label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-bold text-xs focus:outline-none focus:border-blue-500"
              >
                <option value="all-customers">All Active Customers (1,420 Contacts)</option>
                <option value="due-service">Oil / Brake Maintenance Overdue (340 Contacts)</option>
                <option value="inspection-expiring">VA State Inspection Expiring Soon (185 Contacts)</option>
                <option value="vip-loyalty">VIP European Vehicle Owners (95 Contacts)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                Message Text (Max 160 Characters):
              </label>
              <textarea
                rows={4}
                maxLength={160}
                placeholder="Mosaic Motors: Spring maintenance check! Get 15% off full-synthetic oil & brake service this week in Falls Church. Reply BOOK to reserve."
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500 font-mono"
                required
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>Characters: {bulkText.length} / 160</span>
                <span>Recipients: {recipientCounts[targetAudience] || 500}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={!bulkText.trim()}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Broadcast Campaign Now</span>
            </button>
          </form>
        </div>

        <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 flex items-center gap-1.5 mt-6">
          <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>// TODO: connect backend - Twilio Messaging Service API</span>
        </div>
      </div>
    </div>
  );
}
