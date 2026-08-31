'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '@/context/BookingContext';
import { SERVICES_CATALOG, SITE_CONFIG } from '@/lib/siteConfig';
import { 
  X, 
  Check, 
  Calendar as CalendarIcon, 
  Clock, 
  Car, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  ChevronRight, 
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function BookingModal() {
  const { isOpen, closeBooking, selectedServiceId } = useBooking();

  // Form State
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(selectedServiceId || 'oil-change');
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

  // Synchronize when pre-selected service changes
  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  if (!isOpen) return null;

  const mockTimeSlots = [
    '08:00 AM', '09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'
  ];

  const currentService = SERVICES_CATALOG.find((s) => s.id === serviceId) || SERVICES_CATALOG[0];

  const handleNext = () => {
    if (step === 3) {
      // Handle Final Submission
      if (!customerName || !customerPhone || !customerEmail) {
        alert('Please fill out all required contact details.');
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

  const handleResetAndClose = () => {
    setStep(1);
    closeBooking();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 my-8"
      >
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button
            onClick={handleResetAndClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Mosaic Motors Online Scheduler</span>
          </div>

          <h3 className="text-2xl font-extrabold text-white">
            {step === 4 ? 'Appointment Confirmed!' : 'Book Service Appointment'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {SITE_CONFIG.name} • {SITE_CONFIG.address.formatted}
          </p>

          {/* Stepper Header (Steps 1 to 3) */}
          {step < 4 && (
            <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs">
              <div className={`py-2 rounded-xl font-bold transition-all ${
                step === 1 ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800 text-slate-400'
              }`}>
                1. Service & Vehicle
              </div>
              <div className={`py-2 rounded-xl font-bold transition-all ${
                step === 2 ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800 text-slate-400'
              }`}>
                2. Date & Time
              </div>
              <div className={`py-2 rounded-xl font-bold transition-all ${
                step === 3 ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800 text-slate-400'
              }`}>
                3. Your Info
              </div>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Select Service & Vehicle */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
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

                {/* Selected Service Card Highlight */}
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

                {/* Vehicle Details Fields */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Vehicle Details (Year, Make, Model):
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block mb-1">YEAR</span>
                      <input
                        type="text"
                        placeholder="2021"
                        value={vehicleYear}
                        onChange={(e) => setVehicleYear(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block mb-1">MAKE</span>
                      <input
                        type="text"
                        placeholder="BMW"
                        value={vehicleMake}
                        onChange={(e) => setVehicleMake(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block mb-1">MODEL</span>
                      <input
                        type="text"
                        placeholder="X5"
                        value={vehicleModel}
                        onChange={(e) => setVehicleModel(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold text-sm"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Date & Time Picker */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Choose Service Date:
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
                    Available Time Slots (Falls Church Bay Availability):
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {mockTimeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                          selectedTimeSlot === slot
                            ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-[1.02]'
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

            {/* STEP 3: Customer Details */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="e.g. Amanda Sterling"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Phone Number (for SMS confirmation) *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        placeholder="(703) 555-0199"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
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
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-semibold"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Service Notes / Symptoms (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Describe any noise, warning lights, or specific requests..."
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium"
                  />
                </div>
              </motion.div>
            )}

            {/* STEP 4: Confirmation Screen */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4 space-y-5"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Confirmation Code
                  </span>
                  <h4 className="text-3xl font-black text-blue-600 tracking-wider">
                    {confirmationCode}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Your appointment has been reserved in our Falls Church bay system.
                  </p>
                </div>

                {/* Summary Card */}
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
                    <span className="text-slate-500">Date & Time:</span>
                    <span className="font-bold text-blue-600">{selectedDate} at {selectedTimeSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Customer:</span>
                    <span className="font-bold text-slate-900">{customerName} ({customerPhone})</span>
                  </div>
                </div>

                {/* Mock SMS Notice */}
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-left text-xs text-amber-900 flex items-start gap-2 max-w-md mx-auto">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p>
                    <strong>Mock SMS Notice:</strong> A confirmation text message has been queued to <strong>{customerPhone}</strong>. You will receive 48hr & 24hr reminders.
                  </p>
                </div>

                <button
                  onClick={handleResetAndClose}
                  className="w-full max-w-md py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-colors"
                >
                  Done & Close Window
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Modal Footer Controls (Steps 1 to 3) */}
        {step < 4 && (
          <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(prev => prev - 1)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={handleNext}
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Processing...' : step === 3 ? 'Confirm & Book Appointment' : 'Continue Step →'}</span>
            </button>
          </div>
        )}

      </motion.div>
    </div>
  );
}
