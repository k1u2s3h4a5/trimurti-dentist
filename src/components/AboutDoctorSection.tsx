import {
  Award,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface AboutDoctorSectionProps {
  onBookClick: () => void;
}

const EXPERIENCE_POINTS = [
  {
    icon: GraduationCap,
    title: 'BDS – GDS, Mumbai',
    text: 'Qualified dental surgeon trained with strong clinical foundations and ongoing dedication to modern dental techniques.',
  },
  {
    icon: Award,
    title: '20+ Years of Experience',
    text: 'Two decades of trusted family, restorative, orthodontic, and implant dental care across generations in Nashik.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-Friendly Approach',
    text: 'Every procedure is explained clearly beforehand so patients feel relaxed, informed, and genuinely heard.',
  },
  {
    icon: ShieldCheck,
    title: 'Gentle, Comfort-First Care',
    text: 'Carefully planned treatments emphasizing precision, hygiene, and minimal discomfort at every visit.',
  },
];

export function AboutDoctorSection({ onBookClick }: AboutDoctorSectionProps) {
  return (
    <section
      id="about-doctor"
      className="py-16 sm:py-24 bg-white border-t border-[#EDF2F2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Official Doctor Portrait — Original Clear Photo */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[420px] sm:min-h-[500px] rounded-[28px] overflow-hidden border border-[#D8E5E6] bg-white shadow-[0_20px_50px_-24px_rgba(8,58,63,0.18)] flex flex-col">
              <div className="relative flex-1 min-h-[360px] sm:min-h-[440px] w-full overflow-hidden">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-21_at_6.42.35_AM_31ec3010.jpeg"
                  alt={`${CLINIC_INFO.doctorName} – Official portrait at ${CLINIC_INFO.name}`}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-6 py-4 bg-white border-t border-[#EDF2F2] text-left shrink-0">
                <p className="font-display text-xl text-[#083A3F] font-semibold leading-tight">
                  {CLINIC_INFO.doctorName}
                </p>
                <p className="text-xs text-[#8F6B29] font-medium mt-1">
                  {CLINIC_INFO.qualification} · {CLINIC_INFO.experience}
                </p>
              </div>
            </div>
          </div>

          {/* Doctor Bio & Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#8F6B29] mb-3">
              About The Doctor
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#083A3F] leading-[1.18] tracking-tight text-balance">
              Meet Your Dentist – {CLINIC_INFO.doctorName}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[#0B4F55]">
              <span>{CLINIC_INFO.qualification}</span>
              <span className="text-[#C19A52]" aria-hidden="true">
                ·
              </span>
              <span>{CLINIC_INFO.experience}</span>
              <span className="text-[#C19A52]" aria-hidden="true">
                ·
              </span>
              <span>CIDCO, Nashik</span>
            </div>

            <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-[#4B5F63] max-w-2xl">
              Dr. Swati Deore is an experienced dental professional dedicated to
              providing quality dental care with compassion, precision and
              patient comfort. With over 20 years of experience, she focuses on
              personalized treatment planning and helping patients achieve
              healthy, confident smiles.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {EXPERIENCE_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="p-5 rounded-2xl bg-[#F7FAFA] border border-[#E2ECEC] flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#DCE7E7] text-[#0B4F55] flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#083A3F]">
                        {point.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#4B5F63] mt-1 leading-relaxed">
                        {point.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0B4F55] hover:bg-[#083A3F] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Book a Consultation with Dr. Swati</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
