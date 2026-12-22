import { useMemo } from 'react';
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO, WEEKLY_HOURS } from '../data/clinicData';
import { getClinicLiveStatus } from '../utils/clinicHours';

export function ContactSection() {
  const currentDay = useMemo(() => getClinicLiveStatus().currentDayName, []);

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    CLINIC_INFO.mapsQuery
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CLINIC_INFO.mapsQuery
  )}`;

  const whatsappDirectUrl = `https://wa.me/${
    CLINIC_INFO.whatsappDigits
  }?text=${encodeURIComponent(
    'Hello Trimurti Dental Clinic, I would like to enquire about an appointment.'
  )}`;

  return (
    <section
      id="contact-location"
      className="py-16 sm:py-24 bg-white border-t border-[#EDF2F2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#8F6B29] mb-3">
            Visit Our Clinic
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#083A3F] tracking-tight">
            Contact &amp; Location
          </h2>
          <p className="mt-3 text-base text-[#4B5F63] leading-relaxed">
            Conveniently located behind Atul Dairy at Trimurti Chowk in CIDCO,
            Durganagar, Nashik.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Contact Details & Hours */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl border border-[#DCE7E7] bg-[#F7FAFA] p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#083A3F]">
                  {CLINIC_INFO.name}
                </h3>
                <p className="text-sm text-[#4B5F63] mt-0.5">
                  {CLINIC_INFO.doctorName} · {CLINIC_INFO.qualification}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-[#0B4F55] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#31474B] leading-relaxed">
                  {CLINIC_INFO.address}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  className="w-5 h-5 text-[#0B4F55] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="text-sm font-semibold text-[#083A3F] hover:text-[#0B4F55] hover:underline tabular-nums"
                >
                  {CLINIC_INFO.phoneRaw}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Instagram
                  className="w-5 h-5 text-[#0B4F55] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#0B4F55] hover:underline inline-flex items-center gap-1"
                >
                  <span>{CLINIC_INFO.instagramHandle}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.phoneTel}
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0B4F55] hover:bg-[#083A3F] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#15803D] hover:bg-[#116932] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Complete Weekly Opening Hours */}
            <div className="rounded-2xl border border-[#DCE7E7] bg-white p-6 sm:p-7 flex-1">
              <div className="flex items-center gap-2.5 mb-4">
                <Clock className="w-4.5 h-4.5 text-[#C19A52]" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-[#083A3F]">
                  Clinic Opening Hours
                </h3>
              </div>

              <ul className="divide-y divide-[#EEF3F3] text-sm">
                {WEEKLY_HOURS.map((entry) => {
                  const isToday = entry.day === currentDay;
                  return (
                    <li
                      key={entry.day}
                      className={`py-2.5 flex items-center justify-between gap-3 ${
                        isToday ? 'font-semibold text-[#083A3F]' : 'text-[#4B5F63]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span>{entry.day}</span>
                        {isToday && (
                          <span className="text-[11px] font-medium text-[#8F6B29]">
                            (Today)
                          </span>
                        )}
                      </span>
                      {entry.closed ? (
                        <span className="text-red-700 font-semibold text-xs tracking-wide">
                          CLOSED
                        </span>
                      ) : (
                        <span className="text-right tabular-nums text-xs sm:text-[13px]">
                          {entry.morning} · {entry.evening}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Embedded Google Maps & Directions */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[380px] lg:min-h-[520px] rounded-[28px] overflow-hidden border border-[#DCE7E7] bg-[#EDF5F5] shadow-[0_18px_45px_-22px_rgba(8,58,63,0.18)]">
              <iframe
                title="Trimurti Dental Clinic location map – CIDCO, Nashik"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px] lg:min-h-[520px] border-0"
                allowFullScreen
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#4B5F63]">
                {CLINIC_INFO.addressShort}
              </p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#0B4F55] text-[#0B4F55] hover:bg-[#0B4F55] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
