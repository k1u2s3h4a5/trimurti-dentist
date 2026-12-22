import { Instagram, MapPin, Phone, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface FooterProps {
  onSelectServiceToBook: (serviceName: string) => void;
}

const FEATURED_SERVICES = [
  'Dental Implants',
  'Braces Treatment',
  'Smile Designing',
  'Dental Crowns & Bridges',
  'Kids Dentistry',
  'Wisdom Tooth Removal',
  'Laser Dentistry',
  'Full Mouth Rehabilitation',
];

export function Footer({ onSelectServiceToBook }: FooterProps) {
  const whatsappUrl = `https://wa.me/${
    CLINIC_INFO.whatsappDigits
  }?text=${encodeURIComponent(
    'Hello Trimurti Dental Clinic, I would like to book an appointment.'
  )}`;

  return (
    <footer className="bg-[#083A3F] text-white/85 pt-16 pb-24 sm:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-white mb-4"
            >
              <svg
                viewBox="0 0 32 32"
                className="w-7 h-7 text-[#E5CFA0] shrink-0"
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
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-display text-xl font-semibold tracking-tight">
                {CLINIC_INFO.name}
              </span>
            </a>

            <p className="text-sm font-medium text-white">
              {CLINIC_INFO.doctorName}
            </p>
            <p className="text-xs text-[#E5CFA0] mt-1">
              {CLINIC_INFO.qualification} · {CLINIC_INFO.experience}
            </p>
            <p className="text-sm text-white/75 mt-4 leading-relaxed">
              Compassionate, personalized dental care for families in CIDCO,
              Nashik — focused on comfort, clarity, and lasting oral health.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Trimurti Dental Clinic on Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C19A52] text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#15803D] text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={CLINIC_INFO.phoneTel}
                aria-label="Call Trimurti Dental Clinic"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#136F77] text-white flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E5CFA0] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about-doctor" className="hover:text-white transition-colors">
                  About Dr. Swati Deore
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Dental Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a
                  href="#book-appointment"
                  className="hover:text-white transition-colors"
                >
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Patient Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#contact-location"
                  className="hover:text-white transition-colors"
                >
                  Contact &amp; Location
                </a>
              </li>
            </ul>
          </div>

          {/* Highlighted Services */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E5CFA0] mb-4">
              Dental Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FEATURED_SERVICES.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceToBook(name)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E5CFA0] mb-4">
              Contact &amp; Hours
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#E5CFA0] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-white/80 leading-relaxed">
                  {CLINIC_INFO.address}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#E5CFA0] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="text-white font-medium hover:text-[#E5CFA0] transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phoneRaw}
                </a>
              </div>
              <div className="pt-2 border-t border-white/10 text-xs text-white/75 space-y-1 tabular-nums">
                <p className="text-white/95 font-medium">Monday – Saturday</p>
                <p>Morning: 10:00 AM – 1:00 PM</p>
                <p>Evening: 6:00 PM – 9:00 PM</p>
                <p className="text-[#E5CFA0] pt-0.5">Sunday: CLOSED</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>© 2026 Trimurti Dental Clinic. All Rights Reserved.</p>
          <p>
            Instagram:{' '}
            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E5CFA0] hover:underline"
            >
              {CLINIC_INFO.instagramHandle}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
