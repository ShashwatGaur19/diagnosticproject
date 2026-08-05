import React, { useState } from 'react';
import { TestResult, NavPage } from '../types';

interface TestResultsViewProps {
  result: TestResult;
  onNavigate: (page: NavPage) => void;
  onOpenPdfModal: (res: TestResult) => void;
}

export const TestResultsView: React.FC<TestResultsViewProps> = ({
  result,
  onNavigate,
  onOpenPdfModal
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'abnormal'>('all');
  const [shareSuccess, setShareSuccess] = useState(false);

  const displayedMetrics = filterMode === 'abnormal'
    ? result.metrics.filter((m) => m.status !== 'Normal')
    : result.metrics;

  const handleShare = () => {
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      
      {/* Top Breadcrumb Nav */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <button onClick={() => onNavigate('my-appointments')} className="hover:text-indigo-600 font-medium">
          Patient Portal
        </button>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span>Diagnostic Reports</span>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="font-semibold text-slate-900">{result.testName}</span>
      </div>

      {/* Report Header Card */}
      <div className="bg-slate-900 text-white p-6 sm:p-10 rounded-3xl shadow-xs border border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {result.category}
              </span>
              <span className="text-xs text-slate-400">Completed: {result.date}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-medium text-white mt-2">
              {result.testName}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenPdfModal(result)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2 shadow-xs transition-colors"
            >
              <span className="material-symbols-outlined text-base">picture_as_pdf</span>
              Official PDF Report
            </button>
            <button
              onClick={handleShare}
              className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              <span className="material-symbols-outlined text-base">share</span>
              {shareSuccess ? 'Link Copied!' : 'Share'}
            </button>
          </div>
        </div>

        {/* Patient Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-400">
          <div>
            <span className="text-slate-400 block">Patient Name:</span>
            <span className="font-semibold text-white text-sm">{result.patientName}</span>
            <span className="text-[11px] block text-slate-400">{result.patientAge} • {result.patientGender}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Ordering Physician:</span>
            <span className="font-semibold text-white text-sm">{result.doctorName}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Reference Code:</span>
            <span className="font-mono font-semibold text-indigo-400 text-sm">{result.referenceNo}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Laboratory ID:</span>
            <span className="font-mono font-semibold text-white text-sm">{result.labRefNo}</span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Table Section (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-medium text-slate-900">Diagnostic Parameters & Observed Values</h2>
                <p className="text-xs text-slate-500">High-throughput automated laser flow cytometry results</p>
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-full text-xs font-medium border border-slate-200">
                <button
                  onClick={() => setFilterMode('all')}
                  className={`px-3 py-1 rounded-full transition-all ${
                    filterMode === 'all' ? 'bg-slate-900 text-white font-medium' : 'text-slate-600'
                  }`}
                >
                  All ({result.metrics.length})
                </button>
                <button
                  onClick={() => setFilterMode('abnormal')}
                  className={`px-3 py-1 rounded-full transition-all ${
                    filterMode === 'abnormal' ? 'bg-amber-600 text-white font-medium' : 'text-slate-600'
                  }`}
                >
                  Flagged Out-of-Range ({result.metrics.filter((m) => m.status !== 'Normal').length})
                </button>
              </div>
            </div>

            {/* Metrics Table */}
            <div className="overflow-x-auto border border-slate-100 rounded-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                  <tr>
                    <th className="py-3.5 px-4 font-semibold">Parameter</th>
                    <th className="py-3.5 px-4 font-semibold">Result Value</th>
                    <th className="py-3.5 px-4 font-semibold">Unit</th>
                    <th className="py-3.5 px-4 font-semibold">Reference Interval</th>
                    <th className="py-3.5 px-4 font-semibold text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {displayedMetrics.map((m, idx) => (
                    <tr
                      key={idx}
                      className={m.status !== 'Normal' ? 'bg-amber-50/70 hover:bg-amber-100/60' : 'hover:bg-slate-50'}
                    >
                      <td className="py-3.5 px-4 font-medium text-slate-900">{m.parameter}</td>
                      <td className={`py-3.5 px-4 font-bold text-sm ${m.status !== 'Normal' ? 'text-amber-800' : 'text-slate-900'}`}>
                        {m.result}
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 font-medium">{m.unit}</td>
                      <td className="py-3.5 px-4 text-slate-500">{m.normalRange}</td>
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold ${
                            m.status === 'Normal'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                              : 'bg-amber-100 text-amber-900 border border-amber-200'
                          }`}
                        >
                          {m.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pathologist Notes Box */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-medium text-slate-900 text-sm">
                <span className="material-symbols-outlined text-indigo-600">clinical_notes</span>
                Chief Pathologist Interpretation & Notes
              </div>
              <p className="text-slate-600 leading-relaxed italic">
                "{result.pathologistNotes}"
              </p>
              <div className="pt-2 text-[11px] font-medium text-slate-900 flex items-center justify-between border-t border-slate-200/60">
                <span>Verified by Dr. Elena Rostova, MD (Chief Pathologist)</span>
                <span className="text-indigo-600">ISO 15189 Certified Stamp</span>
              </div>
            </div>

          </div>

        </div>

        {/* Right Sidebar Actions (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
            <h3 className="font-medium text-slate-900 text-sm flex items-center gap-1.5">
              <span className="material-symbols-outlined text-indigo-600">build</span>
              Report Actions
            </h3>

            <div className="space-y-2.5 text-xs">
              <button
                onClick={() => onOpenPdfModal(result)}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium flex items-center justify-between transition-colors shadow-xs"
              >
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-indigo-400">picture_as_pdf</span>
                  Download PDF Report
                </span>
                <span className="material-symbols-outlined text-base">download</span>
              </button>

              <button
                onClick={() => window.print()}
                className="w-full py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200 rounded-xl font-medium flex items-center justify-between transition-colors"
              >
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">print</span>
                  Print Report Document
                </span>
                <span className="material-symbols-outlined text-base">chevron_right</span>
              </button>

              <button
                onClick={handleShare}
                className="w-full py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200 rounded-xl font-medium flex items-center justify-between transition-colors"
              >
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">mail</span>
                  Send Link to Physician
                </span>
                <span className="material-symbols-outlined text-base">chevron_right</span>
              </button>
            </div>
          </div>

          {/* Need Clinical Followup Card */}
          <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100 space-y-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700 bg-white px-2.5 py-0.5 rounded-full border border-indigo-100">
              Next Step
            </span>
            <h4 className="font-medium text-slate-900 text-sm">Need a Doctor Consultation?</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Schedule a telehealth or in-person consultation with our physician panel to discuss your laboratory findings.
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium text-xs shadow-xs transition-colors"
            >
              Request Physician Callback
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
