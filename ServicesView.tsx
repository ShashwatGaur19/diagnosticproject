import React, { useState } from 'react';
import { NavPage } from '../types';
import { DIAGNOSTIC_TESTS, BENTO_MRI_URL, WELLNESS_IMG_URL } from '../data/mockData';

interface ServicesViewProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: (testId?: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({ onNavigate, onOpenBooking }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'Radiology' | 'Pathology' | 'Cardiology' | 'Health Packages'>('all');

  const categories = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'Radiology', label: 'Radiology & Imaging' },
    { id: 'Pathology', label: 'Pathology & Lab' },
    { id: 'Cardiology', label: 'Cardiology' },
    { id: 'Health Packages', label: 'Wellness Packages' },
  ];

  const filteredTests = activeCategory === 'all'
    ? DIAGNOSTIC_TESTS
    : DIAGNOSTIC_TESTS.filter((t) => t.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
          Diagnostic Excellence
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium text-slate-900 tracking-tight">
          Specialized Diagnostic Services
        </h1>
        <p className="text-base text-slate-500 leading-relaxed">
          Combining ultra-high resolution 3.0T MRI, 128-slice HRCT, automated pathology assays, and non-invasive cardiac imaging under one roof.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 pb-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat.id
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-100'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Services Highlight Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Radiology Banner Card */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between space-y-6">
          <div className="absolute inset-0 z-0">
            <img src={BENTO_MRI_URL} alt="Radiology" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
          </div>
          <div className="relative z-10 space-y-3">
            <span className="bg-indigo-600 text-white text-xs font-medium px-3 py-1 rounded-full inline-block">
              3.0T High-Field Technology
            </span>
            <h2 className="text-2xl font-medium">Radiology & Advanced Imaging</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sub-millimeter spatial resolution for neurovascular, musculoskeletal, abdominal, and thoracic imaging. 100% digital PACS integration.
            </p>
          </div>
          <div className="relative z-10 pt-4 flex flex-wrap gap-2 text-xs">
            <span className="bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700 text-slate-300">3.0T MRI Brain & Spine</span>
            <span className="bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700 text-slate-300">128-Slice Chest HRCT</span>
            <span className="bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700 text-slate-300">3D Ultrasonography</span>
          </div>
        </div>

        {/* Executive Wellness Banner Card */}
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between space-y-6">
          <div className="space-y-3 relative z-10">
            <span className="bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-slate-200 inline-block">
              Comprehensive Health Checkups
            </span>
            <h2 className="text-2xl font-medium text-slate-900">Executive Preventive Packages</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Comprehensive single-day health audits engineered to detect early-stage metabolic, cardiac, and oncological biomarkers before symptoms appear.
            </p>
          </div>
          <div className="relative z-10 flex items-center justify-between pt-4">
            <div>
              <div className="text-xs text-slate-400">Starts from</div>
              <div className="text-2xl font-semibold text-indigo-600">$650</div>
            </div>
            <button
              onClick={() => onOpenBooking('test-executive-wellness')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all shadow-xs"
            >
              Book Executive Package <span className="material-symbols-outlined text-base">calendar_month</span>
            </button>
          </div>
        </div>

      </div>

      {/* List of Specific Diagnostic Tests */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-medium text-slate-900">Available Diagnostic Tests & Procedures</h2>
          <button
            onClick={() => onNavigate('tests')}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            Search Full Catalog (500+) <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTests.map((test) => (
            <div
              key={test.id}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs hover:border-slate-200 transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {test.category}
                  </span>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-slate-900">${test.price}</div>
                    {test.originalPrice && (
                      <div className="text-[11px] text-slate-400 line-through">${test.originalPrice}</div>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-medium text-slate-900 leading-snug">{test.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{test.description}</p>
                
                {/* Details Pills */}
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 pt-1">
                  <span className="bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[13px] text-indigo-600">schedule</span>
                    Report: {test.turnAroundTime}
                  </span>
                  {test.fastingRequired ? (
                    <span className="bg-amber-50 text-amber-800 px-2.5 py-1 rounded-full border border-amber-200 flex items-center gap-1 font-semibold">
                      <span className="material-symbols-outlined text-[13px]">no_food</span> Fasting Required
                    </span>
                  ) : (
                    <span className="bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1 font-semibold">
                      <span className="material-symbols-outlined text-[13px]">check_circle</span> No Fasting
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-[11px] text-slate-400 truncate max-w-[200px]" title={test.preparation}>
                  Prep: {test.preparation}
                </span>
                <button
                  onClick={() => onOpenBooking(test.id)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-xs font-medium flex items-center gap-1 shrink-0 transition-colors shadow-xs"
                >
                  <span className="material-symbols-outlined text-sm">calendar_month</span> Book Test
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
