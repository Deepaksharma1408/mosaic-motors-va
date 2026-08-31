'use client';

import React, { useState } from 'react';
import { MockAppointment, NOTIFICATION_STAGES } from '@/lib/siteConfig';
import { 
  CheckCircle2, 
  Clock, 
  Send, 
  Calendar, 
  AlertCircle, 
  RefreshCw, 
  XCircle, 
  Sparkles,
  PhoneCall
} from 'lucide-react';

interface NotificationTimelineProps {
  appointment: MockAppointment;
  onUpdateStage?: (newStage: number) => void;
}

export default function NotificationTimeline({ appointment, onUpdateStage }: NotificationTimelineProps) {
  const [currentStage, setCurrentStage] = useState(appointment.currentStage || 3);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const handleStageClick = (stageNum: number) => {
    setCurrentStage(stageNum);
    if (onUpdateStage) onUpdateStage(stageNum);
    
    // // TODO: connect backend - Trigger automated SMS/Email event via Webhook (e.g. Twilio / SendGrid)
    console.log(`Updated appointment ${appointment.id} to stage ${stageNum}`);
  };

  const handleMockAction = (actionName: string) => {
    // // TODO: connect backend - Process customer response webhook (Confirm, Cancel, Reschedule)
    setActionNotice(`Mock Action Triggered: Customer executed "${actionName}" for ${appointment.id}`);
    setTimeout(() => setActionNotice(null), 4000);
  };

  return (
    <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Notification Status Tracker
            </span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
              {appointment.id}
            </span>
          </div>

          <h4 className="text-xl font-extrabold text-slate-900">
            {appointment.customerName} — {appointment.vehicle}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Service: <strong>{appointment.serviceTitle}</strong> • Slot: <strong>{appointment.date} @ {appointment.timeSlot}</strong>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleStageClick(Math.min(currentStage + 1, 5))}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Advance Next Stage</span>
          </button>
        </div>
      </div>

      {/* Interactive Stage Notice */}
      {actionNotice && (
        <div className="mt-4 p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Visual 5-Stage Timeline */}
      <div className="py-8 relative">
        {/* Connecting Track Line */}
        <div className="hidden lg:block absolute top-1/2 left-10 right-10 h-1 bg-slate-200 -translate-y-1/2 z-0" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
          {NOTIFICATION_STAGES.map((stg) => {
            const isCompleted = stg.stage <= currentStage;
            const isCurrent = stg.stage === currentStage;

            return (
              <div
                key={stg.stage}
                onClick={() => handleStageClick(stg.stage)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-blue-50/90 border-blue-600 shadow-md ring-2 ring-blue-600/20'
                    : isCompleted
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-slate-50 border-slate-200 opacity-60'
                }`}
              >
                <div>
                  {/* Badge & Stage Number */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${
                      isCompleted ? 'bg-emerald-600 text-white' : 'bg-slate-300 text-slate-700'
                    }`}>
                      {stg.stage}
                    </span>

                    <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                      isCurrent
                        ? 'bg-blue-600 text-white'
                        : isCompleted
                        ? 'bg-emerald-200 text-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}>
                      {isCompleted ? 'Sent / Done' : 'Pending'}
                    </span>
                  </div>

                  <h5 className="font-extrabold text-slate-900 text-sm mb-1 leading-snug">
                    {stg.name}
                  </h5>

                  <p className="text-xs text-slate-600 mb-3">
                    {stg.label}
                  </p>
                </div>

                {/* Stage Specific Mock Buttons (For Stage 3: Reminder Sent) */}
                {stg.stage === 3 && isCurrent && (
                  <div className="pt-3 border-t border-blue-200 space-y-1.5">
                    <span className="text-[10px] font-bold text-blue-900 block mb-1">Customer Interactive Actions:</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleMockAction('Confirm Appointment'); }}
                      className="w-full py-1.5 px-2 rounded-lg bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Simulate Customer "Confirm"</span>
                    </button>

                    <button
                      onClick={(e) => { e.stopPropagation(); handleMockAction('Reschedule Request'); }}
                      className="w-full py-1.5 px-2 rounded-lg bg-blue-600 text-white text-[11px] font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Simulate "Reschedule"</span>
                    </button>

                    <button
                      onClick={(e) => { e.stopPropagation(); handleMockAction('Cancel Appointment'); }}
                      className="w-full py-1.5 px-2 rounded-lg bg-rose-600 text-white text-[11px] font-bold hover:bg-rose-700 transition-colors flex items-center justify-center gap-1"
                    >
                      <XCircle className="w-3 h-3" />
                      <span>Simulate "Cancel"</span>
                    </button>
                  </div>
                )}

                <div className="pt-2 text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>Timestamp: 2026-08-31 {stg.stage}:00 PM</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Helper Note */}
      <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-500 border border-slate-200 flex items-center justify-between">
        <span>Click any stage card above to test manual status overrides.</span>
        <span className="font-semibold text-slate-700">// TODO: connect backend - Automated Twilio SMS Cron</span>
      </div>
    </div>
  );
}
