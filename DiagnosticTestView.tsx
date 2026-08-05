import React, { useState } from 'react';
import { DiagnosticTestItem } from '../types';
import { DIAGNOSTIC_TESTS } from '../data/mockData';

interface DiagnosticTestsViewProps {
  onOpenBooking: (testId?: string) => void;
}

export const DiagnosticTestsView: React.FC<DiagnosticTestsViewProps> = ({ onOpenBooking }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [fastingOnly, setFastingOnly] = useState(false);

  const categories = ['All', 'Radiology', 'Pathology', 'Cardiology', 'Health Packages'];

  const filteredTests = DIAGNOSTIC_TESTS.filter((test) => {
    const matchesSearch = test.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || test.category === selectedCategory;
    const matchesFasting = !fastingOnly || test.fastingRequired;
    return matchesSearch && matchesCategory && matchesFasting;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-10">
      
      {/* Search Header */}
      <div className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl shadow-sm space-y-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-950 border border-indigo-500/30 text-xs font-semibold text-indigo-300">
            <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
            Test Directory
          </div>
          <h1 className="text-3xl sm:text-4xl font-medium text-white tracking-tight">
            Search Diagnostic Tests & Health Packages
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Browse our full spectrum of 500+ clinical lab assays, 3.0T MRI protocols, and cardiac imaging scans.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative max-w-3xl">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-2xl">
            search
          </span>
          <input
            type="text"
            placeholder="Search test name (e.g. MRI Brain, CBC, Lipid Panel, HRCT Chest)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white text-slate-900 rounded-2xl text-sm font-medium shadow-xs focus:outline-hidden focus:ring-2 focus:ring-indigo-600 placeholder:text-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          )}
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
          <span className="text-slate-400 font-medium">Filter by Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white font-semibold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
          <label className="ml-auto flex items-center gap-2 cursor-pointer text-slate-400 hover:text-white">
            <input
              type="checkbox"
              checked={fastingOnly}
              onChange={(e) => setFastingOnly(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-0 accent-indigo-600"
            />
            <span>Show Fasting Required Only</span>
          </label>
        </div>
      </div>

      {/* Tests Results Count */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-medium px-2">
        <span>Showing {filteredTests.length} diagnostic procedures</span>
        <span>All prices inclusive of blood collection & digital PACS report</span>
      </div>

      {/* Test Items Grid */}
      {filteredTests.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-100 space-y-3">
          <span className="material-symbols-outlined text-4xl text-slate-400">search_off</span>
          <h3 className="text-lg font-medium text-slate-900">No matching tests found</h3>
          <p className="text-xs text-slate-500">Try adjusting your search terms or clearing category filters.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setFastingOnly(false);
            }}
            className="px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-medium"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTests.map((test) => (
            <div
              key={test.id}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4 flex flex-col justify-between hover:border-slate-200 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-100">
                      {test.category}
                    </span>
                    {test.fastingRequired && (
                      <span className="px-2.5 py-1 bg-amber-50 text-amber-800 text-[10px] font-semibold rounded-full border border-amber-200 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">no_food</span> Fasting
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-semibold text-slate-900">${test.price}</span>
                    {test.originalPrice && (
                      <span className="text-xs text-slate-400 line-through block">${test.originalPrice}</span>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-medium text-slate-900">{test.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{test.description}</p>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-900">Turnaround Time:</span>
                    <span>{test.turnAroundTime}</span>
                  </div>
                  {test.sampleType && (
                    <div className="flex justify-between">
                      <span className="font-medium text-slate-900">Sample Type:</span>
                      <span>{test.sampleType}</span>
                    </div>
                  )}
                  <div className="pt-1 border-t border-slate-200/60 text-[11px]">
                    <span className="font-semibold text-slate-900">Prep instructions:</span> {test.preparation}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">verified</span> Digital Report Included
                </span>
                <button
                  onClick={() => onOpenBooking(test.id)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <span className="material-symbols-outlined text-base">calendar_month</span> Book Test
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
