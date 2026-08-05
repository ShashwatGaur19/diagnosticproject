import React, { useState } from 'react';
import { NavPage, Appointment, TestResult } from './types';
import { DEFAULT_APPOINTMENTS, DEFAULT_TEST_RESULTS } from './data/mockData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { BookAppointmentModal } from './components/BookAppointmentModal';
import { ReportPdfModal } from './components/ReportPdfModal';

import { HomeView } from './views/HomeView';
import { ServicesView } from './views/ServicesView';
import { DiagnosticTestsView } from './views/DiagnosticTestsView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { BookingConfirmedView } from './views/BookingConfirmedView';
import { MyAppointmentsView } from './views/MyAppointmentsView';
import { TestResultsView } from './views/TestResultsView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<NavPage>('home');
  const [appointments, setAppointments] = useState<Appointment[]>(DEFAULT_APPOINTMENTS);
  const [testResults] = useState<TestResult[]>(DEFAULT_TEST_RESULTS);
  
  const [latestAppointment, setLatestAppointment] = useState<Appointment>(DEFAULT_APPOINTMENTS[0]);
  const [selectedResult, setSelectedResult] = useState<TestResult>(DEFAULT_TEST_RESULTS[0]);

  // Modals state
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedTestId, setSelectedTestId] = useState<string | undefined>(undefined);

  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [pdfResult, setPdfResult] = useState<TestResult>(DEFAULT_TEST_RESULTS[0]);

  const handleOpenBooking = (testId?: string) => {
    setSelectedTestId(testId);
    setIsBookingModalOpen(true);
  };

  const handleBookingSuccess = (newAppt: Appointment) => {
    setAppointments((prev) => [newAppt, ...prev]);
    setLatestAppointment(newAppt);
    setIsBookingModalOpen(false);
    setCurrentPage('booking-confirmed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPdfModal = (res: TestResult) => {
    setPdfResult(res);
    setIsPdfModalOpen(true);
  };

  const handleNavigate = (page: NavPage) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-['Inter',sans-serif] selection:bg-indigo-600 selection:text-white">
      
      {/* Top Sticky Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
        appointmentsCount={appointments.length}
      />

      {/* Main Page View Router */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'services' && (
          <ServicesView
            onNavigate={handleNavigate}
            onOpenBooking={(testId) => handleOpenBooking(testId)}
          />
        )}

        {currentPage === 'tests' && (
          <DiagnosticTestsView
            onOpenBooking={(testId) => handleOpenBooking(testId)}
          />
        )}

        {currentPage === 'about' && (
          <AboutView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'contact' && (
          <ContactView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'booking-confirmed' && (
          <BookingConfirmedView
            appointment={latestAppointment}
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'my-appointments' && (
          <MyAppointmentsView
            appointments={appointments}
            testResults={testResults}
            onNavigate={handleNavigate}
            onSelectResult={(res) => setSelectedResult(res)}
            onOpenBooking={() => handleOpenBooking()}
            onOpenPdfModal={handleOpenPdfModal}
          />
        )}

        {currentPage === 'test-results' && (
          <TestResultsView
            result={selectedResult}
            onNavigate={handleNavigate}
            onOpenPdfModal={handleOpenPdfModal}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Floating WhatsApp Action Widget */}
      <WhatsAppButton onOpenBooking={() => handleOpenBooking()} />

      {/* Appointment Booking Modal */}
      <BookAppointmentModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        onBookingSuccess={handleBookingSuccess}
        initialTestId={selectedTestId}
      />

      {/* PDF Diagnostic Report Modal */}
      <ReportPdfModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        result={pdfResult}
      />

    </div>
  );
}
