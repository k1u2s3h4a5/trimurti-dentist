import { useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  Anchor,
  ArrowRight,
  Baby,
  CheckCircle2,
  Compass,
  Crown,
  Droplets,
  Feather,
  Heart,
  Layers,
  LayoutGrid,
  Moon,
  ScanLine,
  Scissors,
  Shield,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Thermometer,
  Wind,
  Wrench,
  X,
  Zap,
  Columns2,
} from 'lucide-react';
import {
  DENTAL_SERVICES,
  SERVICE_CATEGORIES,
  type DentalService,
  type ServiceCategory,
  type ServiceIconKey,
} from '../data/clinicData';

interface ServicesSectionProps {
  onSelectServiceToBook: (serviceName: string) => void;
}

const ICON_MAP: Record<ServiceIconKey, typeof Sparkles> = {
  align: SlidersHorizontal,
  crown: Crown,
  implant: Anchor,
  baby: Baby,
  surgery: Scissors,
  droplet: Droplets,
  zap: Zap,
  scan: ScanLine,
  smile: Smile,
  sparkles: Sparkles,
  layers: Layers,
  heart: Heart,
  wind: Wind,
  alert: AlertCircle,
  wrench: Wrench,
  thermometer: Thermometer,
  grid: LayoutGrid,
  shield: Shield,
  check: CheckCircle2,
  moon: Moon,
  compass: Compass,
  pillar: Columns2,
  feather: Feather,
  activity: Activity,
};

export function ServicesSection({
  onSelectServiceToBook,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [selectedService, setSelectedService] = useState<DentalService | null>(
    null
  );

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  const filteredServices =
    activeCategory === 'All'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#F7FAFA] border-t border-[#E6EFEF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#8F6B29] mb-3">
              Comprehensive Dental Care
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#083A3F] tracking-tight text-balance">
              Our Dental Services
            </h2>
            <p className="mt-3 text-base text-[#4B5F63] leading-relaxed">
              From routine check-ups and gentle pediatric dentistry to implants,
              braces, and complete smile designing — explore all 24 treatments
              offered at Trimurti Dental Clinic.
            </p>
          </div>

          <p className="text-sm text-[#4B5F63] tabular-nums shrink-0">
            Showing{' '}
            <span className="font-semibold text-[#083A3F]">
              {filteredServices.length}
            </span>{' '}
            of {DENTAL_SERVICES.length} treatments
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter dental services by category"
          className="flex flex-wrap items-center gap-2 mb-9"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0B4F55] text-white shadow-sm'
                    : 'bg-white text-[#3B5156] border border-[#DCE7E7] hover:border-[#0B4F55]/50 hover:text-[#0B4F55]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 24 Dental Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredServices.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <article
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="group flex flex-col bg-white rounded-2xl border border-[#DCE7E7] hover:border-[#0B4F55]/45 p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(8,58,63,0.16)] cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EDF5F5] group-hover:bg-[#0B4F55] text-[#0B4F55] group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-[#8F6B29] tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#083A3F] leading-snug group-hover:text-[#0B4F55] transition-colors">
                  {service.name}
                </h3>

                <p className="text-[11px] font-medium text-[#667B80] mt-1">
                  {service.category}
                </p>

                <p className="mt-3 text-sm text-[#4B5F63] leading-relaxed flex-1">
                  {service.shortDescription}
                </p>

                <div className="mt-5 pt-4 border-t border-[#EFF4F4] flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#667B80] group-hover:text-[#0B4F55] transition-colors">
                    View details
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectServiceToBook(service.name);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EDF5F5] hover:bg-[#0B4F55] text-[#0B4F55] hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Treatment</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#083A3F]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-[28px] max-w-xl w-full overflow-hidden shadow-2xl border border-[#DCE7E7] animate-fade-up max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedService.previewImage && (
              <div className="relative h-48 sm:h-52 w-full bg-[#EDF5F5] overflow-hidden shrink-0">
                <img
                  src={selectedService.previewImage}
                  alt={`Illustrative visual for ${selectedService.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#083A3F]/75 via-[#083A3F]/15 to-transparent" />
                <p className="absolute bottom-3 left-5 text-[11px] text-white/85">
                  Illustrative treatment visual
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 text-[#083A3F] hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
                  aria-label="Close treatment details"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            )}

            <div className="p-6 sm:p-8 overflow-y-auto">
              {!selectedService.previewImage && (
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-[#8F6B29] tabular-nums">
                    Treatment {selectedService.number} · {selectedService.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="w-9 h-9 rounded-full bg-[#F2F7F7] text-[#083A3F] hover:bg-[#E2ECEC] flex items-center justify-center cursor-pointer"
                    aria-label="Close treatment details"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>
              )}

              {selectedService.previewImage && (
                <p className="text-xs font-medium text-[#8F6B29] tabular-nums mb-1.5">
                  Treatment {selectedService.number} · {selectedService.category}
                </p>
              )}

              <h3
                id="service-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#083A3F]"
              >
                {selectedService.name}
              </h3>

              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4B5F63]">
                {selectedService.fullDescription}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E6EFEF]">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#0B4F55] mb-3">
                  What You Can Expect
                </p>
                <ul className="space-y-2.5">
                  {selectedService.careHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[#31474B]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#C19A52] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedService.name;
                    setSelectedService(null);
                    onSelectServiceToBook(name);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0B4F55] hover:bg-[#083A3F] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Book {selectedService.name}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-3 rounded-full text-sm font-medium text-[#4B5F63] hover:text-[#083A3F] hover:bg-[#F2F7F7] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
