import { useState } from 'react';
import { Phone, ArrowRight, Star, Award, ShieldCheck, MessageSquareQuote } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
}

const HIGHLIGHTS = [
  {
    icon: Award,
    value: '20+ Years',
    label: 'Of Dental Experience',
  },
  {
    icon: Star,
    value: '5.0 / 5.0',
    label: 'Star Patient Rating',
  },
  {
    icon: MessageSquareQuote,
    value: '1,263',
    label: 'Patient Reviews',
  },
  {
    icon: ShieldCheck,
    value: '24+ Care',
    label: 'Advanced Dental Treatments',
  },
];

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative bg-gradient-to-b from-[#F5F9F9] via-white to-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Content */}
          <div className="lg:col-span-6 relative rounded-[28px] overflow-hidden flex flex-col justify-center p-7 sm:p-10 lg:p-11 border border-[#C19A52]/35 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.3)] bg-[#0E0E0E] animate-fade-up">
            {/* Clinic Signage Background Photo — Original Clear Colors */}
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_3.55.24_AM__1__1__55372cdf.jpeg"
              alt="Trimurti Dental Clinic illuminated wall signage"
              className="absolute inset-0 w-full h-full object-cover object-[center_42%] scale-[1.15] pointer-events-none select-none"
            />
            {/* Minimal neutral dim only for text legibility — preserves original photo colors */}
            <div
              className="absolute inset-0 bg-black/40 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col justify-center">
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#F3D89A] mb-4 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                {CLINIC_INFO.name} · CIDCO, Nashik
              </p>

              <h1 className="font-display text-[clamp(2.15rem,3.9vw,3.45rem)] leading-[1.12] font-semibold text-white tracking-tight text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                Your Smile Deserves the Best Dental Care
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/95 max-w-xl drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
                Experience advanced, comfortable and personalized dental care with{' '}
                <span className="font-semibold text-white">
                  {CLINIC_INFO.doctorName}
                </span>{' '}
                at {CLINIC_INFO.name}, Nashik.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C19A52] hover:bg-[#D4B06A] text-[#051F22] text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-white/40 hover:border-white bg-white/10 hover:bg-white/20 backdrop-blur-[2px] text-white text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
                >
                  Explore Our Services
                </a>

                <a
                  href={CLINIC_INFO.phoneTel}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-full text-white/95 hover:text-[#E5CFA0] text-sm font-semibold transition-colors duration-200 whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E5CFA0]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-white/85">
                <span>{CLINIC_INFO.qualification}</span>
                <span className="text-[#E5CFA0]" aria-hidden="true">
                  ·
                </span>
                <span>Mon–Sat: 10 AM – 1 PM &amp; 6 PM – 9 PM</span>
                <span className="text-[#E5CFA0]" aria-hidden="true">
                  ·
                </span>
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="tabular-nums font-medium text-[#E5CFA0] hover:underline"
                >
                  {CLINIC_INFO.phoneRaw}
                </a>
              </div>
            </div>
          </div>

          {/* Right Visual Showcase */}
          <div className="lg:col-span-6 relative min-h-[290px] sm:min-h-[380px] lg:min-h-[450px]">
            <div className="relative h-full w-full rounded-[28px] overflow-hidden bg-gradient-to-br from-[#0B4F55] to-[#136F77] shadow-[0_24px_60px_-20px_rgba(8,58,63,0.22)] border border-[#D8E5E6]">
              {!imgError ? (
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-21_at_6.24.08_AM_a98377ec.jpeg"
                  alt="Trimurti Dental Clinic treatment room with mint-teal dental chair and marble walls"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-white/90 p-10 text-center">
                  <span className="font-display text-2xl">
                    {CLINIC_INFO.name}
                  </span>
                  <span className="text-sm text-white/75 mt-2">
                    Calm, modern dental care in Nashik
                  </span>
                </div>
              )}

              {/* Measured scrim caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#083A3F]/85 via-[#083A3F]/35 to-transparent p-6 sm:p-7 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-lg sm:text-xl text-white font-medium">
                    Calm, Patient-First Dentistry
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                    Behind Atul Dairy, Trimurti Chowk, CIDCO, Nashik
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="flex items-center justify-end gap-0.5 text-[#E5C174]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-white/90 mt-1 tabular-nums">
                    {CLINIC_INFO.rating} · {CLINIC_INFO.reviewCount} reviews
                  </p>
                </div>
              </div>
            </div>
            <p className="text-[11px] text-[#667B80] mt-2 text-right">
              Trimurti Dental Clinic · Actual treatment room interior
            </p>
          </div>
        </div>

        {/* Full-Width 4-Column Highlight Strip */}
        <div className="mt-10 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 border border-[#DCE7E7] rounded-2xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#E6EFEF] overflow-hidden">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="p-5 sm:p-6 flex items-start gap-3.5 odd:border-r lg:odd:border-r-0 border-[#E6EFEF]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EDF5F5] text-[#0B4F55] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#083A3F] tabular-nums leading-tight">
                    {item.value}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#4B5F63] mt-1">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
