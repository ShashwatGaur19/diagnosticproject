import React, { useState } from 'react';
import { Appointment, TestResult, NavPage } from '../types';

interface MyAppointmentsViewProps {
  appointments: Appointment[];
  testResults: TestResult[];
  onNavigate: (page: NavPage) => void;
  onSelectResult: (res: TestResult) => void;
  onOpenBooking: () => void;
  onOpenPdfModal: (res: TestResult) => void;
}

export const MyAppointmentsView: React.FC<MyAppointmentsViewProps> = ({
  appointments,
  testResults,
  onNavigate,
  onSelectResult,
  onOpenBooking,
  onOpenPdfModal
}) => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'results'>('appointments');
  const [showPrepId, setShowPrepId] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      
      {/* Portal Header */}
      <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-3xl shadow-xs border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-indigo-400"></span> Secure Patient Portal
          </div>
          <h1 className="text-2xl sm:text-4xl font-medium text-white tracking-tight">
            Patient Medical Records & Appointments
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Welcome back, <span className="font-semibold text-white">Sarah Jenkins</span> (+1 555 234-5678)
          </p>
        </div>

        <button
          onClick={onOpenBooking}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-xl text-xs font-medium flex items-center gap-2 shrink-0 shadow-xs transition-all"
        >
          <span className="material-symbols-outlined text-base">calendar_month</span>
          Book New Diagnostic Test
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-6 text-sm font-medium">
        <button
          onClick={() => setActiveTab('appointments')}
          className={`pb-3 border-b-2 flex items-center gap-2 transition-all ${
            activeTab === 'appointments'
              ? 'border-indigo-600 text-indigo-600 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span className="material-symbols-outlined text-lg">event</span>
          Upcoming Appointments ({appointments.length})
        </button>

        <button
          onClick={() => setActiveTab('results')}
          className={`pb-3 border-b-2 flex items-center gap-2 transition-all ${
            activeTab === 'results'
              ? 'border-indigo-600 text-indigo-600 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span className="material-symbols-outlined text-lg">clinical_notes</span>
          Diagnostic Reports & Results ({testResults.length})
        </button>
      </div>

      {/* Tab 1: Appointments List */}
      {activeTab === 'appointments' && (
        <div className="space-y-6">
          {appointments.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-3xl border border-slate-100 space-y-3">
              <span className="material-symbols-outlined text-4xl text-slate-300">event_busy</span>
              <h3 className="text-lg font-medium text-slate-900">No upcoming appointments</h3>
              <p className="text-xs text-slate-500">Schedule a diagnostic scan or pathology sample collection anytime.</p>
              <button
                onClick={onOpenBooking}
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-xs font-medium"
              >
                Schedule Appointment
              </button>
            </div>
          ) : (
            appointments.map((appt) => (
              <div
                key={appt.id}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[11px] font-mono font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                      REF: {appt.referenceNo}
                    </span>
                    <h3 className="text-xl font-medium text-slate-900 mt-2">{appt.serviceName}</h3>
                  </div>
                  <span className="px-3.5 py-1 bg-emerald-50 text-emerald-800 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-emerald-100">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> {appt.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    <span className="text-slate-500 block font-medium">Scheduled Time</span>
                    <span className="font-semibold text-slate-900 text-sm">{appt.date}</span>
                    <span className="font-semibold text-indigo-600 block">@ {appt.timeSlot}</span>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    <span className="text-slate-500 block font-medium">Facility Suite</span>
                    <span className="font-semibold text-slate-900 text-sm">{appt.location}</span>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    <span className="text-slate-500 block font-medium">Patient Registered</span>
                    <span className="font-semibold text-slate-900 text-sm">{appt.patientName}</span>
                    <span className="text-slate-500 block">{appt.patientPhone}</span>
                  </div>
                </div>

                {/* Prep instructions toggle */}
                {showPrepId === appt.id && (
                  <div className="p-4 bg-amber-50/70 border border-amber-200/60 rounded-2xl space-y-2 text-xs text-amber-900">
                    <h4 className="font-semibold flex items-center gap-1.5 text-amber-950">
                      <span className="material-symbols-outlined text-base">checklist</span> Pre-Test Preparation Checklist:
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-slate-700">
                      {appt.prepInstructions.map((p, idx) => (
                        <li key={idx}>{p}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() => setShowPrepId(showPrepId === appt.id ? null : appt.id)}
                    className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-base">info</span>
                    {showPrepId === appt.id ? 'Hide Preparation Notes' : 'View Preparation Notes'}
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => alert('Appointment rescheduled! Customer care will contact you.')}
                      className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200 rounded-xl text-xs font-medium transition-colors"
                    >
                      Reschedule Slot
                    </button>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Test Results & Reports */}
      {activeTab === 'results' && (
        <div className="space-y-6">
          {testResults.map((res) => (
            <div
              key={res.id}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-md">
                      {res.category}
                    </span>
                    <span className="text-xs text-slate-500">Date: {res.date}</span>
                  </div>
                  <h3 className="text-xl font-medium text-slate-900 mt-1">{res.testName}</h3>
                </div>
                <span className="px-3.5 py-1 bg-emerald-50 text-emerald-800 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-emerald-100">
                  <span className="material-symbols-outlined text-base text-emerald-600">verified</span> Report Ready
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block font-medium">Patient</span>
                  <span className="font-semibold text-slate-900">{res.patientName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-medium">Ordering Doctor</span>
                  <span className="font-semibold text-slate-900">{res.doctorName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-medium">Reference Code</span>
                  <span className="font-mono font-semibold text-indigo-600">{res.referenceNo}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-medium">Lab ID</span>
                  <span className="font-mono font-semibold text-slate-900">{res.labRefNo}</span>
                </div>
              </div>

              {/* Remarks Preview */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs text-slate-600 space-y-1">
                <span className="font-semibold text-slate-900 block">Summary Note:</span>
                <p className="line-clamp-2 italic">{res.pathologistNotes}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  onClick={() => {
                    onSelectResult(res);
                    onNavigate('test-results');
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2 shadow-xs transition-colors"
                >
                  <span className="material-symbols-outlined text-base">analytics</span>
                  View Detailed Interactive Report
                </button>

                <button
                  onClick={() => onOpenPdfModal(res)}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-base">picture_as_pdf</span>
                  Download PDF Report
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
