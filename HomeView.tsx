import React, { useState } from 'react';
import { NavPage } from '../types';
import { HERO_BG_URL, BENTO_MRI_URL, WELLNESS_IMG_URL, SPECIALISTS } from '../data/mockData';

interface HomeViewProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenBooking }) => {
  const [inquiryCategory, setInquiryCategory] = useState('Radiology');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryPhone.trim()) return;
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      onOpenBooking();
    }, 1500);
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative min-h-[560px] sm:min-h-[620px] flex items-center bg-slate-900 overflow-hidden text-white rounded-b-3xl sm:rounded-b-[40px] shadow-sm">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BG_URL}
            alt="Advanced Medical Imaging Suite"
            className="w-full h-full object-cover object-center opacity-25 filter contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-14 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-xs font-semibold text-indigo-300">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
              New: 3.0T High-Field MRI & Low-Dose HRCT Active
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] text-white font-sans">
              Precision Diagnostics for <span className="text-slate-400">modern care.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl font-normal">
              Empowering healthcare decisions with sub-millimeter diagnostic precision, accelerated digital results, and compassionate care. CAP & ISO 15189 accredited facility.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3.5 rounded-xl text-sm font-medium flex items-center gap-2.5 shadow-xs transition-all transform active:scale-98"
              >
                <span className="material-symbols-outlined text-lg">calendar_month</span>
                Book Appointment Online
              </button>

              <button
                onClick={() => onNavigate('tests')}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-6 py-3.5 rounded-xl text-sm font-medium border border-slate-700 flex items-center gap-2 transition-all"
              >
                <span className="material-symbols-outlined text-lg">search</span>
                Explore 500+ Tests
              </button>
            </div>

            {/* Micro Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-indigo-400">speed</span>
                <span>4-24hr Turnaround</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-indigo-400">shield</span>
                <span>Low Radiation HRCT</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-indigo-400">contactless</span>
                <span>Digital Portal Access</span>
              </div>
            </div>
          </div>

          {/* Hero Right: Quick Inquiry Card */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-100 text-slate-900 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 tracking-tight">Quick Diagnostic Inquiry</h3>
                  <p className="text-xs text-slate-500">Request a priority slot callback</p>
                </div>
                <span className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined">bolt</span>
                </span>
              </div>

              {inquirySubmitted ? (
                <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-center space-y-2 text-emerald-900">
                  <span className="material-symbols-outlined text-4xl text-emerald-600 animate-bounce">check_circle</span>
                  <h4 className="font-semibold text-base">Inquiry Submitted!</h4>
                  <p className="text-xs text-emerald-700">Our desk is scheduling your slot. Opening appointment wizard...</p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-medium text-slate-500 uppercase tracking-wider mb-1">
                      Required Department
                    </label>
                    <select
                      value={inquiryCategory}
                      onChange={(e) => setInquiryCategory(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-600"
                    >
                      <option value="Radiology">Radiology (MRI / HRCT / Ultrasound)</option>
                      <option value="Pathology">Pathology & Hematology Lab</option>
                      <option value="Cardiology">Cardiology & Echocardiography</option>
                      <option value="Wellness">Full Body Wellness Packages</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-medium text-slate-500 uppercase tracking-wider mb-1">
                      Contact Mobile Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 (555) 000-1122"
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-600"
                      required
                    />
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-[11px] text-slate-600 flex items-center gap-2">
                    <span className="material-symbols-outlined text-base text-indigo-600">schedule</span>
                    Same-day slots available for Emergency Pathology & Ultrasound.
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 shadow-xs transition-all"
                  >
                    <span>Request Callback & Slot</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Key Metrics Statistics Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xs">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-center space-y-1">
            <div className="text-3xl sm:text-4xl font-semibold text-indigo-600">99.8%</div>
            <div className="text-xs font-semibold text-slate-900">Diagnostic Accuracy</div>
            <div className="text-[11px] text-slate-500">Double-blind radiologist audit</div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-center space-y-1">
            <div className="text-3xl sm:text-4xl font-semibold text-slate-900">3.0 Tesla</div>
            <div className="text-xs font-semibold text-slate-900">Ultra High-Field MRI</div>
            <div className="text-[11px] text-slate-500">Sub-millimeter resolution</div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-center space-y-1">
            <div className="text-3xl sm:text-4xl font-semibold text-indigo-600">500+</div>
            <div className="text-xs font-semibold text-slate-900">Diagnostic Assays</div>
            <div className="text-[11px] text-slate-500">In-house automated lab</div>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-center space-y-1">
            <div className="text-3xl sm:text-4xl font-semibold text-slate-900">&lt; 4 Hours</div>
            <div className="text-xs font-semibold text-slate-900">Stat Blood Results</div>
            <div className="text-[11px] text-slate-500">Instant digital portal push</div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Core Diagnostic Specialties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              Our Expertise
            </div>
            <h2 className="text-2xl sm:text-4xl font-medium text-slate-900 tracking-tight">
              Comprehensive Diagnostic Ecosystem
            </h2>
          </div>
          <button
            onClick={() => onNavigate('services')}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            View All Services <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Bento Card 1: 3.0T Radiology (Large) */}
          <div className="md:col-span-2 bg-slate-900 text-white rounded-3xl overflow-hidden shadow-sm relative min-h-[340px] flex flex-col justify-between p-8 group">
            <div className="absolute inset-0 z-0">
              <img
                src={BENTO_MRI_URL}
                alt="3.0T MRI Scanner"
                className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
            </div>

            <div className="relative z-10 flex justify-between items-start">
              <span className="px-3.5 py-1.5 rounded-full bg-indigo-600 text-xs font-medium tracking-wide">
                Radiology & Advanced Imaging
              </span>
              <span className="material-symbols-outlined text-3xl text-indigo-300">radiology</span>
            </div>

            <div className="relative z-10 space-y-3 pt-12">
              <h3 className="text-2xl sm:text-3xl font-medium">3.0T MRI & 128-Slice HRCT Scanning</h3>
              <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
                Featuring quiet-scan MRI sequences for claustrophobia reduction and ultra-low radiation dosage protocol for lung HRCT and cardiac scans.
              </p>
              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={() => onNavigate('services')}
                  className="bg-white text-slate-900 hover:bg-slate-100 px-5 py-2.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  Explore Radiology Services <span className="material-symbols-outlined text-base">chevron_right</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bento Card 2: Pathology */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between space-y-6 hover:border-slate-200 transition-all">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">science</span>
              </div>
              <span className="text-xs font-medium text-slate-500 uppercase bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                Automated LIMS
              </span>
            </div>
            <div>
              <h3 className="text-xl font-medium text-slate-900 mb-2">Automated Pathology Lab</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                High-throughput hematology, biochemistry, and tumor biomarker profiling overseen by board-certified pathologists.
              </p>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="text-xs font-medium text-indigo-600 flex items-center gap-1 hover:underline pt-2"
            >
              Browse Pathology Assays <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>

          {/* Bento Card 3: Cardiology */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between space-y-6 hover:border-slate-200 transition-all">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">ecg_heart</span>
              </div>
              <span className="text-xs font-medium text-slate-500 uppercase bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                Cardiac Care
              </span>
            </div>
            <div>
              <h3 className="text-xl font-medium text-slate-900 mb-2">Non-Invasive Cardiology</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Color Doppler Echocardiography, 24-Hour Holter monitoring, and Coronary CT Angiography (CCTA) with calcium scoring.
              </p>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="text-xs font-medium text-indigo-600 flex items-center gap-1 hover:underline pt-2"
            >
              Cardiology Details <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>

          {/* Bento Card 4: Executive Health (Wide) */}
          <div className="md:col-span-2 bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden relative">
            <div className="space-y-3 max-w-md relative z-10">
              <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-slate-200 inline-block">
                Comprehensive Preventive Care
              </span>
              <h3 className="text-2xl font-medium text-slate-900">Executive Health & Wellness Packages</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Single-day comprehensive screenings combining blood panels, cardiac Doppler, organ ultrasound, and full-body scans.
              </p>
              <button
                onClick={onOpenBooking}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2 transition-colors shadow-xs"
              >
                Schedule Package ($650) <span className="material-symbols-outlined text-base">calendar_month</span>
              </button>
            </div>

            <div className="w-full sm:w-56 h-40 rounded-2xl overflow-hidden shadow-xs border border-slate-200 shrink-0 relative">
              <img
                src={WELLNESS_IMG_URL}
                alt="Executive Wellness"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Senior Diagnostic Specialists Section */}
      <section className="bg-slate-50/50 py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-1">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              Clinical Leadership
            </div>
            <h2 className="text-2xl sm:text-4xl font-medium text-slate-900 tracking-tight">
              Led by Renowned Radiologists & Pathologists
            </h2>
            <p className="text-sm text-slate-500">
              Our sub-specialized physicians interpret every diagnostic study with rigorous peer review.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SPECIALISTS.map((spec) => (
              <div key={spec.id} className="bg-white rounded-3xl p-6 border border-slate-100 space-y-4 flex flex-col justify-between hover:border-indigo-200 transition-all shadow-xs">
                <div className="space-y-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-100 shadow-xs mx-auto">
                    <img src={spec.photoUrl} alt={spec.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-center space-y-1">
                    <h3 className="text-lg font-medium text-slate-900">{spec.name}</h3>
                    <div className="text-xs font-semibold text-indigo-600">{spec.title}</div>
                    <div className="text-[11px] text-slate-500">{spec.qualification}</div>
                    <div className="text-[10px] uppercase font-bold text-slate-400 pt-1">{spec.experience}</div>
                  </div>
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <div className="text-[11px] font-medium text-slate-400 uppercase">Key Focus Areas:</div>
                    <div className="flex flex-wrap gap-1">
                      {spec.specialties.map((s, idx) => (
                        <span key={idx} className="bg-slate-50 text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded-full border border-slate-100">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span className="material-symbols-outlined text-base">calendar_month</span>
                  Book Consultation / Study
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm border border-slate-800">
          <div className="space-y-3 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-medium text-white">Need Urgent Diagnostic Imaging or STAT Blood Work?</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Same-day appointments available for MRI, CT scans, and pathology. Receive your secure report directly on your mobile device.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <button
              onClick={onOpenBooking}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-full text-sm font-medium shadow-xs transition-transform active:scale-98"
            >
              Book Appointment Now
            </button>
            <a
              href="tel:18005552546"
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-6 py-3.5 rounded-full text-sm font-medium border border-slate-700 flex items-center gap-2 transition-colors"
            >
              <span className="material-symbols-outlined text-base">phone</span>
              Call Helpline
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
