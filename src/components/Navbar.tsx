import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'About Dr.', href: '#about-doctor' },
  { label: 'Services', href: '#services' },
  { label: 'Booking Appointment', href: '#book-appointment' },
  { label: 'Contact & Location', href: '#contact-location' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#D8E5E6]'
          : 'bg-white border-b border-[#EDF2F2]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#083A3F] whitespace-nowrap shrink-0 group"
          aria-label="Trimurti Dental Clinic Home"
        >
          <svg
            viewBox="0 0 32 32"
            className="w-7 h-7 shrink-0 text-[#0B4F55] transition-transform duration-200 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M16 4.5C11.2 4.5 7.5 7.6 7.5 12.2c0 3.4 1.6 5.8 2.4 9.5.5 2.4 1.2 5.8 2.8 5.8 1.5 0 1.8-4.5 3.3-4.5s1.8 4.5 3.3 4.5c1.6 0 2.3-3.4 2.8-5.8.8-3.7 2.4-6.1 2.4-9.5 0-4.6-3.7-7.7-8.5-7.7Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12.2 10.6c1.1-1.3 2.4-1.8 3.8-1.8s2.7.5 3.8 1.8"
              stroke="#C19A52"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#083A3F]">
            {CLINIC_INFO.name}
          </span>
        </a>

        {/* Zone 2: Four Main Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#31474B] hover:text-[#0B4F55] transition-colors relative py-1 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C19A52] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B4F55] hover:bg-[#083A3F] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#083A3F] hover:bg-[#EDF5F5] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E4EEEE] shadow-lg">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 px-3 rounded-xl text-[15px] font-medium text-[#112124] hover:bg-[#F5F9F9] hover:text-[#0B4F55] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#EDF2F2] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  handleNavClick();
                  onBookClick();
                }}
                className="w-full py-3 px-5 rounded-full bg-[#0B4F55] hover:bg-[#083A3F] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Book Appointment
              </button>
              <a
                href={CLINIC_INFO.phoneTel}
                className="w-full py-2.5 px-5 rounded-full border border-[#D8E5E6] text-[#0B4F55] text-center text-sm font-medium tabular-nums"
              >
                Call {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
