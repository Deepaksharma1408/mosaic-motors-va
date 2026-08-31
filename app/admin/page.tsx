'use client';

import React, { useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import NotificationTimeline from '@/components/NotificationTimeline';
import SmsLogPanel from '@/components/SmsLogPanel';
import AnalyticsWidget from '@/components/AnalyticsWidget';
import { MOCK_APPOINTMENTS, MockAppointment } from '@/lib/siteConfig';
import { 
  CalendarCheck, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Eye, 
  Sparkles,
  Mail,
  Send,
  User,
  Plus
} from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState<MockAppointment[]>(MOCK_APPOINTMENTS);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string>('MM-9041');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Email Campaign Studio State
  const [emailSubject, setEmailSubject] = useState('Spring Safety Inspection & Oil Service Discount - 15% Off');
  const [emailTemplate, setEmailTemplate] = useState('inspection-reminder');
  const [emailNotice, setEmailNotice] = useState<string | null>(null);

  const selectedAppointment = appointments.find((a) => a.id === selectedAppointmentId) || appointments[0];

  const filteredAppointments = appointments.filter((app) => {
    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    const matchesQuery = 
      app.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.vehicle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const handleUpdateStage = (newStage: number) => {
    setAppointments(prev => prev.map(a => a.id === selectedAppointmentId ? { ...a, currentStage: newStage } : a));
  };

  const handleSendEmailCampaign = (e: React.FormEvent) => {
    e.preventDefault();

    // // TODO: connect backend - SendGrid Bulk Email API (POST /api/email/campaign)
    setEmailNotice('Mock Campaign Sent! Successfully queued 1,420 customer emails via SendGrid.');
    setTimeout(() => setEmailNotice(null), 5000);
  };

  return (
    <div className="py-8 px-4 md:px-8 max-w-[1600px] mx-auto min-h-screen">
      
      {/* Top Banner Notice */}
      <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2 font-semibold">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>ADMIN PREVIEW SHELL:</strong> Purely frontend UI preview mode. Data is managed in local state. All backend operations marked with <code className="bg-amber-100 px-1 py-0.5 rounded font-mono text-[11px]">// TODO: connect backend</code> comments.
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Navigation Sidebar */}
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Admin Workspace Panel */}
        <main className="flex-1 space-y-8 overflow-hidden">
          
          {/* TAB 1: Appointments Table & Notification Timeline */}
          {activeTab === 'appointments' && (
            <div className="space-y-8">
              
              {/* Appointments List Section */}
              <div className="glass-card rounded-3xl p-6 bg-white border border-slate-200">
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 mb-6">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                      <CalendarCheck className="w-5 h-5 text-blue-600" />
                      Master Appointments Table
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Select an appointment below to load its 5-Stage Notification Timeline.
                    </p>
                  </div>

                  {/* Filter & Search Controls */}
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Search name, ID, vehicle..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>

                {/* Table View */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="py-3 px-4">Appt ID</th>
                        <th className="py-3 px-4">Customer</th>
                        <th className="py-3 px-4">Vehicle</th>
                        <th className="py-3 px-4">Service</th>
                        <th className="py-3 px-4">Scheduled Date</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredAppointments.map((app) => {
                        const isSelected = app.id === selectedAppointmentId;
                        return (
                          <tr
                            key={app.id}
                            onClick={() => setSelectedAppointmentId(app.id)}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? 'bg-blue-50/80 font-bold' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="py-3 px-4 font-mono font-extrabold text-blue-700">
                              {app.id}
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-bold text-slate-900">{app.customerName}</div>
                              <div className="text-[10px] text-slate-400">{app.customerPhone}</div>
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-700">
                              {app.vehicle}
                            </td>
                            <td className="py-3 px-4 font-medium text-slate-600">
                              {app.serviceTitle}
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-800">
                              {app.date} @ {app.timeSlot}
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                                app.status === 'Confirmed' ? 'bg-blue-100 text-blue-800' :
                                app.status === 'In Progress' ? 'bg-amber-100 text-amber-800' :
                                app.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                                'bg-purple-100 text-purple-800'
                              }`}>
                                {app.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                onClick={(e) => { e.stopPropagation(); setSelectedAppointmentId(app.id); }}
                                className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold text-[11px] hover:bg-blue-700 transition-colors"
                              >
                                {isSelected ? 'Active' : 'Inspect'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Appointment Notification Timeline Widget */}
              <NotificationTimeline 
                appointment={selectedAppointment} 
                onUpdateStage={handleUpdateStage}
              />

            </div>
          )}

          {/* TAB 2: SMS Log & Bulk SMS Campaign */}
          {activeTab === 'sms' && (
            <SmsLogPanel />
          )}

          {/* TAB 3: Email Campaign Studio */}
          {activeTab === 'email' && (
            <div className="glass-card rounded-3xl p-8 bg-white border border-slate-200 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Email Campaign Studio
                    </span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Newsletter & Broadcast Composer
                  </h3>
                </div>
                <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  1,420 Active Subscribers
                </span>
              </div>

              {emailNotice && (
                <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl border border-emerald-200 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{emailNotice}</span>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Form Controls */}
                <form onSubmit={handleSendEmailCampaign} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Email Template Preset:
                    </label>
                    <select
                      value={emailTemplate}
                      onChange={(e) => {
                        setEmailTemplate(e.target.value);
                        if (e.target.value === 'inspection-reminder') {
                          setEmailSubject('Official Virginia State Safety Inspection Reminder - Falls Church');
                        } else if (e.target.value === 'spring-special') {
                          setEmailSubject('Spring Maintenance Special: $25 Off Synthetic Oil & Brake Flush');
                        }
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900"
                    >
                      <option value="inspection-reminder">State Inspection Expiry Reminder</option>
                      <option value="spring-special">Spring Maintenance Special Coupon</option>
                      <option value="custom">Blank Custom Announcement</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Subject Line *
                    </label>
                    <input
                      type="text"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Target Customer Segment:
                    </label>
                    <select className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900">
                      <option>All Newsletter Subscribers (1,420)</option>
                      <option>European Vehicle Owners (380)</option>
                      <option>Inspection Due Next 30 Days (210)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Broadcast Newsletter via SendGrid</span>
                  </button>
                </form>

                {/* Live Preview Box */}
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 font-sans">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2">
                    HTML Email Preview Card
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-black text-slate-900">MOSAIC<span className="text-blue-600">MOTORS</span></span>
                      <span className="text-[10px] text-slate-400 font-semibold">Falls Church, VA</span>
                    </div>

                    <h4 className="font-extrabold text-slate-900 text-base">{emailSubject}</h4>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      Dear Valued Customer, <br />
                      Is your vehicle due for its Commonwealth of Virginia Safety Inspection or synthetic oil change? Mosaic Motors at 104 E Broad St has immediate service slots available this week.
                    </p>

                    <div className="p-3 bg-blue-50 rounded-xl text-center text-xs font-bold text-blue-900">
                      Show this email at check-in for $15 Off Any Service over $100
                    </div>

                    <div className="text-[10px] text-slate-400 border-t border-slate-100 pt-3 flex justify-between">
                      <span>Mosaic Motors VA • (703) 555-0199</span>
                      <span>Unsubscribe</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400 font-semibold">// TODO: connect backend - SendGrid Dynamic Templates</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Analytics Dashboard */}
          {activeTab === 'analytics' && (
            <AnalyticsWidget />
          )}

        </main>

      </div>
    </div>
  );
}
