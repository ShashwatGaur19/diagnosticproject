import React from 'react';
import { Appointment, NavPage } from '../types';

interface BookingConfirmedViewProps {
  appointment: Appointment;
  onNavigate: (page: NavPage) => void;
  onOpenBooking: () => void;
}

export const BookingConfirmedView: React.FC<BookingConfirmedViewProps> = ({
  appointment,
  onNavigate,
  onOpenBooking
}) => {
  const handleCalendarAdd = () => {
    alert(`Appointment added to calendar for ${appointment.date} at ${appointment.timeSlot}!`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      
      {/* Top Banner Card */}
      <div className="bg-emerald-600 text-white p-8 sm:p-10 rounded-3xl shadow-sm text-center space-y-4 relative overflow-hidden">
        <div className="w-14 h-14 rounded-full bg-white/20 text-white flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-3xl">check_circle</span>
        </div>
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-100">Instant Booking Confirmation</span>
          <h1 className="text-2xl sm:text-4xl font-medium text-white tracking-tight">
            Your Appointment is Confirmed!
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-lg mx-auto leading-relaxed">
            We have reserved your diagnostic slot. A confirmation SMS and email have been dispatched to your contact details.
          </p>
        </div>

        {/* Reference Number Box */}
        <div className="inline-block bg-white text-slate-900 px-6 py-3 rounded-2xl shadow-xs border border-emerald-100">
          <span className="text-xs text-slate-500 font-medium block uppercase tracking-wider">Reference Number</span>
          <span className="text-2xl font-bold font-mono text-indigo-600 tracking-wider">
            {appointment.referenceNo}
          </span>
        </div>
      </div>

      {/* Appointment Summary Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
        <div className="flex justify-between items-center border-b border-slate-100 pb-4">
          <h2 className="text-lg font-medium text-slate-900 flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-600">event_available</span>
            Appointment Summary
          </h2>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full text-xs font-semibold border border-emerald-100">
            {appointment.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="space-y-1">
            <span className="text-slate-500 font-medium block">Diagnostic Service / Scan:</span>
            <span className="font-semibold text-slate-900 text-sm block">{appointment.serviceName}</span>
          </div>

          <div className="space-y-1">
            <span className="text-slate-500 font-medium block">Scheduled Date & Time:</span>
            <span className="font-semibold text-indigo-600 text-sm block">
              {appointment.date} @ {appointment.timeSlot}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-slate-500 font-medium block">Patient Name & Mobile:</span>
            <span className="font-semibold text-slate-900 text-sm block">
              {appointment.patientName} ({appointment.patientPhone})
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-slate-500 font-medium block">Facility Location:</span>
            <span className="font-semibold text-slate-900 text-sm block">{appointment.location}</span>
          </div>
        </div>
      </div>

      {/* Preparation Checklist */}
      <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-100 space-y-4">
        <h3 className="text-base font-medium text-slate-900 flex items-center gap-2">
          <span className="material-symbols-outlined text-amber-600">checklist</span>
          Important Pre-Test Preparation Guidelines
        </h3>

        <div className="space-y-2.5 text-xs text-slate-600">
          {appointment.prepInstructions.map((step, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-slate-100">
              <span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-semibold text-[11px] shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-relaxed text-slate-800 font-medium">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
        <button
          onClick={() => onNavigate('my-appointments')}
          className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl text-xs font-medium flex items-center gap-2 shadow-xs transition-all"
        >
          <span className="material-symbols-outlined text-base">folder_shared</span>
          View in Patient Portal
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCalendarAdd}
            className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-900 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-base text-indigo-600">calendar_add_on</span>
            Add to Calendar
          </button>
          
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-900 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-base">print</span>
            Print Confirmation
          </button>

          <button
            onClick={onOpenBooking}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-medium transition-colors shadow-xs"
          >
            Book Another Test
          </button>
        </div>
      </div>

    </div>
  );
};
