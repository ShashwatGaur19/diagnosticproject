import React, { useState } from 'react';
import { Appointment, DiagnosticTestItem, NavPage } from '../types';
import { DIAGNOSTIC_TESTS } from '../data/mockData';

interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookingSuccess: (newAppt: Appointment) => void;
  initialTestId?: string;
}

export const BookAppointmentModal: React.FC<BookAppointmentModalProps> = ({
  isOpen,
  onClose,
  onBookingSuccess,
  initialTestId
}) => {
  const selectedTest = DIAGNOSTIC_TESTS.find((t) => t.id === initialTestId) || DIAGNOSTIC_TESTS[0];

  const [testId, setTestId] = useState(selectedTest.id);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [date, setDate] = useState('2024-10-24');
  const [timeSlot, setTimeSlot] = useState('09:30 AM');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const currentTest = DIAGNOSTIC_TESTS.find((t) => t.id === testId) || selectedTest;

  const timeSlots = [
    '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM',
    '10:30 AM', '11:15 AM', '02:00 PM', '03:30 PM', '05:00 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) {
      setErrorMsg('Please enter your full name and contact phone number.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      // Generate unique reference number
      const randomRef = 'CP-' + Math.floor(100000 + Math.random() * 900000);

      // Map category to enum expected in Appointment interface
      let categoryType: 'radiology' | 'pathology' | 'cardiology' | 'wellness' = 'radiology';
      if (currentTest.category === 'Pathology') categoryType = 'pathology';
      if (currentTest.category === 'Cardiology') categoryType = 'cardiology';
      if (currentTest.category === 'Health Packages') categoryType = 'wellness';

      const formattedDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      const prepList = [
        currentTest.fastingRequired
          ? 'Fast for 8 to 12 hours prior to your scheduled sample collection.'
          : 'No special dietary fasting required unless advised by your physician.',
        currentTest.preparation,
        'Bring a valid photo ID and insurance card (if applicable).',
        'Arrive 15 minutes prior to your appointment time slot for registration.'
      ];

      const newAppt: Appointment = {
        id: 'apt-' + Date.now(),
        referenceNo: randomRef,
        patientName,
        patientPhone,
        patientEmail: patientEmail || `${patientName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        serviceName: currentTest.title,
        category: categoryType,
        date: formattedDate !== 'Invalid Date' ? formattedDate : date,
        timeSlot,
        location: 'ClinicPrecise Diagnostic Main Pavilion - Suite 400',
        status: 'Confirmed',
        prepInstructions: prepList
      };

      setIsSubmitting(false);
      onBookingSuccess(newAppt);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-[#e6e8ea] overflow-hidden transition-all my-8">
        
        {/* Header */}
        <div className="bg-[#131b2e] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2170e4] flex items-center justify-center">
              <span className="material-symbols-outlined text-white">calendar_month</span>
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight">Schedule Diagnostic Appointment</h3>
              <p className="text-xs text-[#bec6e0]">Instant Confirmation & Preparation Guide</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined text-base">error</span>
              {errorMsg}
            </div>
          )}

          {/* Test Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#45464d] mb-1.5">
              Select Diagnostic Service or Test
            </label>
            <select
              value={testId}
              onChange={(e) => setTestId(e.target.value)}
              className="w-full px-4 py-3 bg-[#f2f4f6] rounded-xl text-sm font-medium text-[#191c1e] border border-transparent focus:border-[#2170e4] focus:bg-white focus:outline-hidden transition-all"
            >
              {DIAGNOSTIC_TESTS.map((t) => (
                <option key={t.id} value={t.id}>
                  [{t.category}] {t.title} - ${t.price}
                </option>
              ))}
            </select>
            <div className="mt-2 text-xs text-[#45464d] bg-[#f7f9fb] p-3 rounded-xl border border-[#e6e8ea] flex items-start gap-2">
              <span className="material-symbols-outlined text-base text-[#2170e4] shrink-0 mt-0.5">info</span>
              <div>
                <span className="font-semibold text-[#191c1e]">{currentTest.title}:</span>{' '}
                {currentTest.description}
                <div className="mt-1 text-[11px] font-medium text-[#2170e4] flex flex-wrap gap-x-4 gap-y-1">
                  <span>⏱ Turnaround: {currentTest.turnAroundTime}</span>
                  {currentTest.fastingRequired && <span className="text-amber-700">⚠️ Fasting Required</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Date & Time Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#45464d] mb-1.5">
                Preferred Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 bg-[#f2f4f6] rounded-xl text-sm font-medium text-[#191c1e] border border-transparent focus:border-[#2170e4] focus:bg-white focus:outline-hidden transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#45464d] mb-1.5">
                Available Time Slot
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full px-4 py-3 bg-[#f2f4f6] rounded-xl text-sm font-medium text-[#191c1e] border border-transparent focus:border-[#2170e4] focus:bg-white focus:outline-hidden transition-all"
              >
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Patient Details */}
          <div className="space-y-4 pt-2 border-t border-[#e6e8ea]">
            <h4 className="text-sm font-bold text-[#191c1e] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#2170e4] text-base">person</span>
              Patient Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#45464d] mb-1">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#f2f4f6] rounded-xl text-sm text-[#191c1e] border border-transparent focus:border-[#2170e4] focus:bg-white focus:outline-hidden"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#45464d] mb-1">Phone Number *</label>
                <input
                  type="tel"
                  placeholder="e.g. +1 (555) 234-5678"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#f2f4f6] rounded-xl text-sm text-[#191c1e] border border-transparent focus:border-[#2170e4] focus:bg-white focus:outline-hidden"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#45464d] mb-1">Email Address (for Digital Reports)</label>
              <input
                type="email"
                placeholder="e.g. sarah.jenkins@example.com"
                value={patientEmail}
                onChange={(e) => setPatientEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#f2f4f6] rounded-xl text-sm text-[#191c1e] border border-transparent focus:border-[#2170e4] focus:bg-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#45464d] mb-1">Clinical Notes or Doctor Referral (Optional)</label>
              <textarea
                rows={2}
                placeholder="Mention any symptoms, claustrophobia concerns, or referring doctor's name..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#f2f4f6] rounded-xl text-sm text-[#191c1e] border border-transparent focus:border-[#2170e4] focus:bg-white focus:outline-hidden resize-none"
              ></textarea>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-[#e6e8ea] flex items-center justify-between gap-4">
            <div className="text-xs text-[#45464d]">
              Total Fee: <span className="text-lg font-bold text-[#191c1e]">${currentTest.price}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-sm font-medium text-[#45464d] hover:bg-[#f2f4f6] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#2170e4] hover:bg-[#0058be] text-white px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-sm transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Confirming Slot...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-base">check_circle</span>
                    Confirm Appointment
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

      </div>
    </div>
  );
};
