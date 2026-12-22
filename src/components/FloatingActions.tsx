import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface FloatingActionsProps {
  onBookClick: () => void;
}

export function FloatingActions({ onBookClick }: FloatingActionsProps) {
  const whatsappUrl = `https://wa.me/${
    CLINIC_INFO.whatsappDigits
  }?text=${encodeURIComponent(
    'Hello Trimurti Dental Clinic, I would like to book a dental appointment.'
  )}`;

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end gap-2.5 pointer-events-none"
    >
      {/* Book Appointment */}
      <button
        type="button"
        onClick={onBookClick}
        aria-label="Book Appointment"
        className="pointer-events-auto group inline-flex items-center gap-2 h-11 sm:h-12 px-3.5 sm:px-4 rounded-full bg-[#C19A52] hover:bg-[#AD8640] text-white shadow-[0_10px_25px_-8px_rgba(8,58,63,0.45)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
      >
        <CalendarCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
          Book Appointment
        </span>
      </button>

      {/* Call Now */}
      <a
        href={CLINIC_INFO.phoneTel}
        aria-label={`Call ${CLINIC_INFO.phoneRaw}`}
        className="pointer-events-auto inline-flex items-center gap-2 h-11 sm:h-12 px-3.5 sm:px-4 rounded-full bg-[#0B4F55] hover:bg-[#083A3F] text-white shadow-[0_10px_25px_-8px_rgba(8,58,63,0.45)] transition-all duration-200 hover:-translate-y-0.5"
      >
        <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
          Call Now
        </span>
      </a>

      {/* WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Trimurti Dental Clinic on WhatsApp"
        className="pointer-events-auto inline-flex items-center gap-2 h-12 sm:h-13 px-4 rounded-full bg-[#15803D] hover:bg-[#116932] text-white shadow-[0_12px_28px_-8px_rgba(21,128,61,0.55)] transition-all duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
