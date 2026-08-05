import React from 'react';
import { NavPage } from '../types';
import { ABOUT_MRI_URL, ABOUT_RADIOLOGIST_URL, SPECIALISTS } from '../data/mockData';

interface AboutViewProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-16">
      
      {/* Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Copy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            About ClinicPrecise
          </div>
          <h1 className="text-3xl sm:text-5xl font-medium text-slate-900 tracking-tight leading-tight">
            Pioneering Precision Medicine & <span className="text-indigo-600">Advanced Imaging</span>
          </h1>
          <p className="text-base text-slate-500 leading-relaxed">
            Founded with a commitment to clinical accuracy, ClinicPrecise Diagnostic Center bridges cutting-edge diagnostic technology with sub-specialized medical expertise. Our facility is engineered around 3.0T Magnetic Resonance, 128-Slice HRCT, digital echocardiography, and automated molecular pathology.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
            <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-1">
              <div className="text-2xl font-semibold text-indigo-600">100%</div>
              <div className="font-medium text-slate-900">Digital PACS Workflow</div>
              <div className="text-[11px] text-slate-500">Instant physician report access</div>
            </div>
            <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs space-y-1">
              <div className="text-2xl font-semibold text-slate-900">CAP & ISO</div>
              <div className="font-medium text-slate-900">15189 Accredited</div>
              <div className="text-[11px] text-slate-500">International quality standards</div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={onOpenBooking}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-xl text-xs font-medium flex items-center gap-2 shadow-xs transition-all"
            >
              <span className="material-symbols-outlined text-base">calendar_month</span>
              Book a Diagnostic Appointment
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200 px-6 py-3.5 rounded-xl text-xs font-medium transition-colors"
            >
              Contact Facility Desk
            </button>
          </div>
        </div>

        {/* Right Image Composition */}
        <div className="lg:col-span-5 relative">
          <div className="rounded-3xl overflow-hidden shadow-sm border border-slate-100 bg-slate-900">
            <img
              src={ABOUT_MRI_URL}
              alt="3.0T MRI Suite"
              className="w-full h-80 sm:h-96 object-cover opacity-90"
            />
          </div>
          {/* Inset Badge Image */}
          <div className="absolute -bottom-6 -left-6 w-40 sm:w-48 h-40 sm:h-48 rounded-2xl overflow-hidden shadow-md border-4 border-white bg-white hidden sm:block">
            <img
              src={ABOUT_RADIOLOGIST_URL}
              alt="Radiology Consultation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>

      {/* Core Diagnostic Pillars */}
      <div className="space-y-8 pt-8 border-t border-slate-100">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-1">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            Our Quality Standards
          </div>
          <h2 className="text-2xl sm:text-4xl font-medium text-slate-900 tracking-tight">
            Built on Four Pillars of Excellence
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">center_focus_strong</span>
            </div>
            <h3 className="text-lg font-medium text-slate-900">Sub-millimeter Detail</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              High-field 3.0T magnetics capture microscopic anatomical changes in brain, spine, cartilage, and abdominal tissue.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">bolt</span>
            </div>
            <h3 className="text-lg font-medium text-slate-900">Accelerated Turnaround</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Stat pathology results delivered within 4 hours; MRI and CT radiology reports verified and uploaded within 24 hours.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">sentiment_satisfied</span>
            </div>
            <h3 className="text-lg font-medium text-slate-900">Patient Comfort</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Spacious 70cm wide-bore MRI gantry, ambient lighting, and acoustic reduction technology for anxiety-free scans.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">verified_user</span>
            </div>
            <h3 className="text-lg font-medium text-slate-900">Dual Physician Verification</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Critical scans and abnormal laboratory findings undergo mandatory secondary peer review by senior faculty.
            </p>
          </div>
        </div>
      </div>

      {/* Senior Leadership Team */}
      <div className="space-y-6 pt-8 border-t border-slate-100">
        <h2 className="text-2xl font-medium text-slate-900">Medical Faculty & Department Chiefs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPECIALISTS.map((spec) => (
            <div key={spec.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex items-center gap-4">
              <img src={spec.photoUrl} alt={spec.name} className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-100" />
              <div className="space-y-1 text-xs">
                <h3 className="font-medium text-slate-900 text-sm">{spec.name}</h3>
                <div className="text-indigo-600 font-semibold">{spec.title}</div>
                <div className="text-slate-500 text-[11px]">{spec.qualification}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
