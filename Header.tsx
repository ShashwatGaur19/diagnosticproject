import React, { useState } from 'react';
import { NavPage } from '../types';
import { LOGO_URL } from '../data/mockData';

interface HeaderProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  onOpenBooking: () => void;
  appointmentsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenBooking,
  appointmentsCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavPage; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'tests', label: 'Diagnostic Tests' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs transition-all">
      {/* Top Banner Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1 text-slate-300">
              <span className="material-symbols-outlined text-[15px] text-indigo-400">call</span>
              24/7 Hotline: <a href="tel:18005552546" className="font-semibold underline hover:text-indigo-400 transition-colors">+1 (800) 555-2546</a>
            </span>
            <span className="hidden md:inline-block text-slate-700">•</span>
            <span className="hidden md:flex items-center gap-1 text-slate-300">
              <span className="material-symbols-outlined text-[15px] text-indigo-400">location_on</span>
              123 Medical Plaza, Health District, ST 56789
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-indigo-300 font-medium">
              <span className="material-symbols-outlined text-[15px]">verified</span>
              CAP & ISO 15189 Accredited
            </span>
            <button
              onClick={() => onNavigate('my-appointments')}
              className="text-xs font-semibold text-white/90 hover:text-white flex items-center gap-1 ml-2 bg-slate-800 px-2.5 py-1 rounded-full hover:bg-slate-700 transition-colors border border-slate-700"
            >
              <span className="material-symbols-outlined text-[14px]">badge</span>
              Patient Portal ({appointmentsCount})
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 group text-left focus:outline-hidden"
        >
          <img
            src={LOGO_URL}
            alt="ClinicPrecise Diagnostic Center"
            className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <div>
            <div className="text-xl font-semibold tracking-tight text-slate-900 flex items-center gap-1 font-sans">
              Clinic<span className="text-indigo-600">Precise</span>
            </div>
            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
              Diagnostic & Imaging Excellence
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 font-semibold'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => onNavigate('my-appointments')}
            className={`px-3.5 py-2 rounded-full text-xs font-medium border flex items-center gap-1.5 transition-all ${
              currentPage === 'my-appointments' || currentPage === 'test-results'
                ? 'border-indigo-600 bg-indigo-50 text-indigo-600 font-semibold'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-base">folder_shared</span>
            My Reports
            {appointmentsCount > 0 && (
              <span className="bg-indigo-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold ml-1">
                {appointmentsCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenBooking}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-xs font-medium flex items-center gap-2 shadow-xs transition-all transform active:scale-98"
          >
            <span className="material-symbols-outlined text-base">calendar_month</span>
            Book Appointment
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-700 rounded-lg hover:bg-slate-50 focus:outline-hidden"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  currentPage === item.id
                    ? 'bg-indigo-50 text-indigo-600 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              onClick={() => {
                onNavigate('my-appointments');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold bg-slate-50 text-slate-900 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined">folder_shared</span>
                My Portal & Test Results
              </span>
              <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
                {appointmentsCount}
              </span>
            </button>
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full text-center bg-indigo-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">calendar_month</span>
              Book Appointment Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
