import React from 'react';
import { TestResult } from '../types';
import { LOGO_URL } from '../data/mockData';

interface ReportPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: TestResult;
}

export const ReportPdfModal: React.FC<ReportPdfModalProps> = ({ isOpen, onClose, result }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-[#e6e8ea] overflow-hidden my-6 transition-all">
        
        {/* Modal Toolbar */}
        <div className="bg-[#131b2e] text-white p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#89f5e7]">picture_as_pdf</span>
            <span className="font-bold text-sm">Official Diagnostic Report Preview (PDF)</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <span className="material-symbols-outlined text-base">print</span> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
        </div>

        {/* Printable Document Page */}
        <div id="pdf-report-content" className="p-8 sm:p-12 bg-white text-[#191c1e] space-y-8 max-h-[80vh] overflow-y-auto font-sans">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b-2 border-[#131b2e] pb-6 gap-4">
            <div className="flex items-center gap-4">
              <img src={LOGO_URL} alt="ClinicPrecise" className="h-12 w-auto object-contain" />
              <div>
                <h1 className="text-2xl font-black text-[#131b2e] tracking-tight">ClinicPrecise Diagnostics</h1>
                <p className="text-xs text-[#45464d] font-semibold">CAP & ISO 15189 Accredited Pathology Laboratory</p>
                <p className="text-[11px] text-[#45464d]">123 Medical Plaza, Suite 400 • Tel: +1 (800) 555-2546</p>
              </div>
            </div>
            <div className="text-right text-xs space-y-1">
              <div className="inline-block bg-[#f2f4f6] px-3 py-1 rounded-md font-mono font-bold text-[#131b2e]">
                REF: {result.referenceNo}
              </div>
              <div className="text-[#45464d]">Lab ID: <span className="font-semibold text-[#191c1e]">{result.labRefNo}</span></div>
              <div className="text-[#45464d]">Report Date: <span className="font-semibold text-[#191c1e]">{result.date}</span></div>
            </div>
          </div>

          {/* Patient Details Grid */}
          <div className="bg-[#f7f9fb] border border-[#e6e8ea] rounded-xl p-4 text-xs grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <span className="text-[#45464d] block font-medium">Patient Name</span>
              <span className="font-bold text-[#191c1e] text-sm">{result.patientName}</span>
            </div>
            <div>
              <span className="text-[#45464d] block font-medium">Age / Gender</span>
              <span className="font-bold text-[#191c1e] text-sm">{result.patientAge} / {result.patientGender}</span>
            </div>
            <div>
              <span className="text-[#45464d] block font-medium">Ordering Physician</span>
              <span className="font-bold text-[#191c1e] text-sm">{result.doctorName}</span>
            </div>
            <div>
              <span className="text-[#45464d] block font-medium">Status</span>
              <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[11px]">
                {result.status} - Verified
              </span>
            </div>
          </div>

          {/* Test Title */}
          <div className="border-l-4 border-[#2170e4] pl-4 py-1">
            <h2 className="text-lg font-bold text-[#131b2e]">{result.testName}</h2>
            <p className="text-xs text-[#45464d]">Department: {result.category}</p>
          </div>

          {/* Metrics Table */}
          <div className="overflow-x-auto border border-[#e6e8ea] rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#131b2e] text-white">
                <tr>
                  <th className="py-3 px-4 font-semibold">Test Parameter</th>
                  <th className="py-3 px-4 font-semibold">Observed Value</th>
                  <th className="py-3 px-4 font-semibold">Units</th>
                  <th className="py-3 px-4 font-semibold">Biological Reference Interval</th>
                  <th className="py-3 px-4 font-semibold text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e8ea]">
                {result.metrics.map((m, idx) => (
                  <tr key={idx} className={m.status !== 'Normal' ? 'bg-amber-50/60' : 'hover:bg-[#f7f9fb]'}>
                    <td className="py-3 px-4 font-medium text-[#191c1e]">{m.parameter}</td>
                    <td className={`py-3 px-4 font-bold ${m.status !== 'Normal' ? 'text-amber-800' : 'text-[#191c1e]'}`}>
                      {m.result}
                    </td>
                    <td className="py-3 px-4 text-[#45464d]">{m.unit}</td>
                    <td className="py-3 px-4 text-[#45464d]">{m.normalRange}</td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          m.status === 'Normal'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-200 text-amber-900'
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

          {/* Interpretation & Remarks */}
          <div className="bg-[#f2f4f6] p-4 rounded-xl border border-[#e6e8ea] space-y-2 text-xs">
            <h3 className="font-bold text-[#131b2e] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base text-[#2170e4]">clinical_notes</span>
              Pathologist Interpretation & Clinical Notes
            </h3>
            <p className="text-[#45464d] leading-relaxed italic">{result.pathologistNotes}</p>
          </div>

          {/* Signatures */}
          <div className="pt-8 border-t border-[#e6e8ea] flex justify-between items-end text-xs text-[#45464d]">
            <div>
              <p className="font-semibold text-[#191c1e]">Electronically Signed & Validated</p>
              <p>ClinicPrecise Automated LIMS v4.2</p>
            </div>
            <div className="text-right">
              <div className="font-serif italic text-base font-bold text-[#131b2e] border-b border-[#131b2e] pb-1 mb-1 inline-block">
                Dr. Elena Rostova, MD
              </div>
              <p className="font-bold text-[#191c1e]">Dr. Elena Rostova, MD</p>
              <p>Chief Pathologist, FCAP</p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#f2f4f6] border-t border-[#e6e8ea] flex justify-between items-center">
          <span className="text-xs text-[#45464d]">Confidential Medical Report</span>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#131b2e] hover:bg-black text-white rounded-full text-xs font-semibold"
          >
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
};
