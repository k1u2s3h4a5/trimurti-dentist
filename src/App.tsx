/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { LiveStatusBar } from './components/LiveStatusBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutDoctorSection } from './components/AboutDoctorSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { AppointmentSection } from './components/AppointmentSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('book-appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceToBook = useCallback(
    (serviceName: string) => {
      setPreselectedService(serviceName);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleServiceConsumed = useCallback(() => {
    setPreselectedService('');
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#112124] flex flex-col">
      {/* First visible information: Live Asia/Kolkata Open/Closed Status */}
      <LiveStatusBar />

      {/* Sticky Navigation Bar */}
      <Navbar onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSection onBookClick={scrollToBooking} />
        <AboutDoctorSection onBookClick={scrollToBooking} />
        <ServicesSection onSelectServiceToBook={handleSelectServiceToBook} />
        <GallerySection />
        <AppointmentSection
          preselectedService={preselectedService}
          onServiceConsumed={handleServiceConsumed}
        />
        <ReviewsSection />
        <ContactSection />
      </main>

      <Footer onSelectServiceToBook={handleSelectServiceToBook} />
      <FloatingActions onBookClick={scrollToBooking} />
    </div>
  );
}
