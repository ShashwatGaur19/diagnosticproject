import React, { useState } from 'react';
import { NavPage } from '../types';

interface ContactViewProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate, onOpenBooking }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Appointment Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Do I need to fast before my blood test or CT scan?',
      a: 'Fasting (10-12 hours) is required for Lipid Panels, Fasting Blood Glucose, and contrast CT scans. For MRI brain or plain X-rays, fasting is usually not required. Check your test preparation guidelines in your confirmation receipt.'
    },
    {
      q: 'How quickly will my diagnostic report be ready?',
      a: 'Blood pathology results are processed and posted to your Patient Portal within 4 to 8 hours. Radiology scans (MRI, CT, Ultrasound) are interpreted and signed off by board-certified radiologists within 24 hours.'
    },
    {
      q: 'Can I download an official PDF copy of my test results?',
      a: 'Yes! Access your Patient Portal using your Phone Number or Reference Code (e.g. CP-984210) to download high-resolution PDF reports complete with digital signatures.'
    },
    {
      q: 'Are emergency STAT MRI and CT scans available on weekends?',
      a: 'Yes. Our Diagnostic Imaging Pavilion operates 24/7 for emergency radiology referrals and trauma CT scans.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      
      {/* Page Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
          Diagnostic Pavilion & Desk
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium text-slate-900 tracking-tight">
          Get in Touch & Location Details
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed">
          Our patient care desk is available 24/7. Visit our main imaging suite or send us an inquiry for specialized diagnostic prep instructions.
        </p>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form (7 cols) */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-medium text-slate-900">Send a Diagnostic Inquiry</h2>
            <p className="text-xs text-slate-500">Have questions about test prices, preparation, or physician referrals?</p>
          </div>

          {submitted ? (
            <div className="p-8 bg-emerald-50 border border-emerald-100 text-emerald-900 rounded-2xl text-center space-y-3">
              <span className="material-symbols-outlined text-4xl text-emerald-600 animate-bounce">mark_email_read</span>
              <h3 className="text-lg font-semibold">Message Sent Successfully!</h3>
              <p className="text-xs text-emerald-700">Thank you, {name}. Our desk officer will call you at {phone} within 30 minutes.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Sarah Jenkins"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-600"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Mobile Phone *</label>
                  <input
                    type="tel"
                    placeholder="e.g. +1 (555) 234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-600"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. sarah@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-600"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 mb-1">Inquiry Topic</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-600"
                  >
                    <option value="Appointment Inquiry">Appointment Inquiry</option>
                    <option value="Test Preparation Guidelines">Test Preparation Guidelines</option>
                    <option value="Report Portal Support">Report Portal Support</option>
                    <option value="Insurance / Billing">Insurance / Billing</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-600 mb-1">Your Message or Query</label>
                <textarea
                  rows={4}
                  placeholder="Describe your test requirement, doctor referral details, or specific scheduling preferences..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-600 resize-none"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                >
                  Need instant slot? Book online directly <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white px-7 py-3.5 rounded-xl text-xs font-medium flex items-center gap-2 shadow-xs transition-all"
                >
                  <span className="material-symbols-outlined text-base">send</span>
                  Submit Message
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Info & Map (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Contact Details Card */}
          <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl space-y-6 shadow-xs border border-slate-800">
            <h3 className="text-xl font-medium text-white">Diagnostic Center Details</h3>

            <div className="space-y-4 text-xs text-slate-400">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white text-base">location_on</span>
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Main Imaging Pavilion</div>
                  <div>123 Medical Plaza, Suite 400</div>
                  <div>Health District, ST 56789</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white text-base">phone</span>
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Toll-Free Helpline</div>
                  <a href="tel:18005552546" className="text-indigo-400 hover:underline font-semibold">+1 (800) 555-2546</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white text-base">mail</span>
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Digital Support Email</div>
                  <div>care@clinicprecise.com</div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 space-y-1">
                <div className="text-white font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-emerald-400 text-sm">schedule</span>
                  Operating Hours
                </div>
                <div>Outpatient Lab: Mon - Sat 07:00 AM - 09:00 PM</div>
                <div className="text-indigo-300 font-medium">24/7 Emergency Radiology & Trauma CT</div>
              </div>
            </div>
          </div>

          {/* Interactive Simulated Map */}
          <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-xs space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-900 flex items-center gap-1">
                <span className="material-symbols-outlined text-indigo-600">map</span> Center Map Location
              </span>
              <span className="text-[11px] text-indigo-600 font-medium">Valet Parking Available</span>
            </div>

            <div className="w-full h-48 rounded-2xl bg-slate-50 relative overflow-hidden flex items-center justify-center border border-slate-100">
              {/* Simulated styled map grid background */}
              <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
              
              {/* Map Pins */}
              <div className="relative z-10 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-md mx-auto animate-bounce">
                  <span className="material-symbols-outlined text-2xl">local_hospital</span>
                </div>
                <div className="bg-white px-3 py-1.5 rounded-xl shadow-xs border border-slate-100 text-xs font-medium text-slate-900">
                  ClinicPrecise Main Pavilion
                </div>
                <div className="text-[10px] text-slate-500 font-medium">123 Medical Plaza, Suite 400</div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* FAQs Section */}
      <div className="space-y-6 pt-8 border-t border-slate-100">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-1">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            Patient Guidance
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium text-slate-900">Frequently Asked Questions</h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-medium text-sm text-slate-900 flex justify-between items-center gap-4 hover:bg-slate-50"
                >
                  <span>{faq.q}</span>
                  <span className="material-symbols-outlined text-xl text-indigo-600 shrink-0">
                    {isOpen ? 'expand_less' : 'expand_more'}
                  </span>
                </button>

                {isOpen && (
                  <div className="p-5 pt-0 text-xs text-slate-500 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
