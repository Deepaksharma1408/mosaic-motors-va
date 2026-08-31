'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SERVICES_CATALOG, SITE_CONFIG } from '@/lib/siteConfig';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

export default function BookPage() {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState('oil-change');
  const [vehicleYear, setVehicleYear] = useState('2021');
  const [vehicleMake, setVehicleMake] = useState('BMW');
  const [vehicleModel, setVehicleModel] = useState('X5');
  const [selectedDate, setSelectedDate] = useState('2026-09-02');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('09:00 AM');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  const mockTimeSlots = ['08:00 AM', '09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];
  const currentService = SERVICES_CATALOG.find((s) => s.id === serviceId) || SERVICES_CATALOG[0];

  const handleNext = () => {
    if (step === 3) {
      if (!customerName || !customerPhone || !customerEmail) {
        alert('Please fill out all required fields.');
        return;
      }

      setIsSubmitting(true);

      // // TODO: connect backend - POST /api/appointments, Twilio SMS Dispatch & SendGrid Email Confirmation

      setTimeout(() => {
        const generatedCode = `MM-${Math.floor(1000 + Math.random() * 9000)}`;
        setConfirmationCode(generatedCode);
        setIsSubmitting(false);
        setStep(4);
      }, 1000);
    } else {
      setStep(prev => prev + 1);
    }
  };

  return (
    <div className="py-12 px-4 md:px-8 max-w-4xl mx-auto space-y-8">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          <span>Falls Church Service Scheduling System</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Book Your Service Appointment
        </h1>

        <p className="text-sm text-slate-600 max-w-lg mx-auto">
          Reserve your service bay slot at <strong>{SITE_CONFIG.address.formatted}</strong>. Instant SMS confirmation & 48hr reminders.
        </p>
      </div>

      {/* Stepper Wizard Container */}
      <div className="glass-card rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl">
        
        {/* Stepper Header */}
        {step < 4 && (
          <div className="bg-slate-900 text-white p-6 border-b border-slate-800">
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
              <div className={`py-2.5 rounded-xl transition-all ${
                step === 1 ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800 text-slate-400'
              }`}>
                1. Service & Vehicle
              </div>
              <div className={`py-2.5 rounded-xl transition-all ${
                step === 2 ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800 text-slate-400'
              }`}>
                2. Date & Time
              </div>
              <div className={`py-2.5 rounded-xl transition-all ${
                step === 3 ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800 text-slate-400'
              }`}>
                3. Customer Info
              </div>
            </div>
          </div>
        )}

        <div className="p-8">
          {/* Step 1 */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Select Required Auto Service:
                </label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-sm focus:outline-none focus:border-blue-600"
                >
                  {SERVICES_CATALOG.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} ({s.startingPrice}) - {s.estimatedTime}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-blue-600 text-white shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm">{currentService.title}</h5>
                  <p className="text-xs text-slate-600 mt-0.5">{currentService.shortDesc}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs font-bold text-blue-700">
                    <span>Est. Duration: {currentService.estimatedTime}</span>
                    <span>•</span>
                    <span>Starting at {currentService.startingPrice}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Vehicle Specs:
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">YEAR</span>
                    <input
                      type="text"
                      value={vehicleYear}
                      onChange={(e) => setVehicleYear(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">MAKE</span>
                    <input
                      type="text"
                      value={vehicleMake}
                      onChange={(e) => setVehicleMake(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">MODEL</span>
                    <input
                      type="text"
                      value={vehicleModel}
                      onChange={(e) => setVehicleModel(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Select Date:
                </label>
                <input
                  type="date"
                  min="2026-09-01"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Select Time Slot:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {mockTimeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                        selectedTimeSlot === slot
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>{slot}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Amanda Sterling"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Phone (SMS alerts) *</label>
                  <input
                    type="tel"
                    placeholder="(703) 555-0199"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    placeholder="amanda@example.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">Notes / Symptoms</label>
                <textarea
                  rows={3}
                  placeholder="Additional notes for our mechanic..."
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs"
                />
              </div>
            </motion.div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6 space-y-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Confirmation Number</span>
                <h4 className="text-4xl font-black text-blue-600 tracking-wider mt-1">{confirmationCode}</h4>
                <p className="text-xs text-slate-600 mt-1">Slot successfully locked in our Falls Church bay system.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Service:</span>
                  <span className="font-bold text-slate-900">{currentService.title}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Vehicle:</span>
                  <span className="font-bold text-slate-900">{vehicleYear} {vehicleMake} {vehicleModel}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Scheduled:</span>
                  <span className="font-bold text-blue-600">{selectedDate} at {selectedTimeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Contact:</span>
                  <span className="font-bold text-slate-900">{customerName} ({customerPhone})</span>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 text-left flex items-start gap-2 max-w-md mx-auto">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p><strong>Mock SMS Sent:</strong> An SMS confirmation text was dispatched to <strong>{customerPhone}</strong>.</p>
              </div>

              <button
                onClick={() => setStep(1)}
                className="w-full max-w-md py-3 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-md"
              >
                Book Another Appointment
              </button>
            </motion.div>
          )}

        </div>

        {/* Wizard Controls */}
        {step < 4 && (
          <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-between">
            {step > 1 ? (
              <button
                onClick={() => setStep(prev => prev - 1)}
                className="flex items-center gap-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : <div />}

            <button
              onClick={handleNext}
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md"
            >
              <span>{isSubmitting ? 'Processing...' : step === 3 ? 'Confirm & Lock Slot' : 'Next Step →'}</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
