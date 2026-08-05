import React from 'react';
import { NavPage } from '../types';
import { LOGO_URL } from '../data/mockData';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl shadow-xs">
                <img
                  src={LOGO_URL}
                  alt="ClinicPrecise"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-semibold tracking-tight text-white block">
                  Clinic<span className="text-indigo-400">Precise</span>
                </span>
                <span className="text-[10px] tracking-widest text-slate-400 font-bold uppercase">
                  Diagnostic & Imaging Excellence
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              State-of-the-art diagnostic ecosystem offering 3.0T High-Resolution MRI, 128-Slice Low-Dose HRCT, digital echocardiography, automated pathology, and genetic profiling with same-day digital reporting.
            </p>

            {/* Accreditations */}
            <div className="pt-2 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-slate-800 text-xs font-semibold text-indigo-300 flex items-center gap-1.5 border border-slate-700">
                <span className="material-symbols-outlined text-[14px]">verified</span> CAP Accredited
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-1.5 border border-slate-700">
                <span className="material-symbols-outlined text-[14px]">workspace_premium</span> ISO 15189:2022
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-1.5 border border-slate-700">
                <span className="material-symbols-outlined text-[14px]">health_and_safety</span> JCI Standard
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Quick Navigation</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home Page</button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Specialized Services</button>
              </li>
              <li>
                <button onClick={() => onNavigate('tests')} className="hover:text-white transition-colors">Diagnostic Test Catalog</button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About Our Center</button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Location & Contact</button>
              </li>
              <li>
                <button onClick={() => onNavigate('my-appointments')} className="hover:text-white transition-colors">Patient Portal & Reports</button>
              </li>
            </ul>
          </div>

          {/* Col 3: Diagnostic Disciplines */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Departments</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate('services')}>3.0T Neuroradiology</li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate('services')}>128-Slice HRCT Pulmonary</li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate('services')}>Automated Hematology Lab</li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate('services')}>Coronary Angiography (CCTA)</li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate('services')}>Executive Health Packages</li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => onNavigate('services')}>Molecular Genetic Testing</li>
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Center Info</h4>
            <div className="space-y-2 text-sm text-slate-400">
              <p className="flex items-start gap-2">
                <span className="material-symbols-outlined text-lg text-indigo-400 shrink-0 mt-0.5">location_on</span>
                <span>123 Medical Plaza, Suite 400, Health District, ST 56789</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg text-indigo-400 shrink-0">phone</span>
                <a href="tel:18005552546" className="hover:text-white underline">+1 (800) 555-2546</a>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-lg text-indigo-400 shrink-0">mail</span>
                <span>care@clinicprecise.com</span>
              </p>
              <div className="pt-2 text-xs bg-slate-800/60 p-3 rounded-xl border border-slate-700 space-y-1">
                <div className="font-semibold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Operating Hours:
                </div>
                <div className="text-slate-300">Mon - Sat: 07:00 AM - 09:00 PM</div>
                <div className="text-emerald-400 font-medium text-[11px]">Emergency MRI / CT: 24/7 Active</div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} ClinicPrecise Diagnostic Center. All Rights Reserved. Patient Privacy & HIPAA Compliant.
          </div>
          <div className="flex items-center gap-6">
            <button onClick={onOpenBooking} className="text-indigo-400 font-semibold hover:underline">
              Quick Appointment Booking
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
