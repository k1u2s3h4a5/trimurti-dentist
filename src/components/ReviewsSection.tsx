import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Quote,
  Star,
} from 'lucide-react';
import { CLINIC_INFO, PATIENT_TESTIMONIALS } from '../data/clinicData';

export function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const totalReviews = PATIENT_TESTIMONIALS.length;
  const maxStartIndex = Math.max(0, totalReviews - cardsPerView);
  const safeIndex = Math.min(carouselIndex, maxStartIndex);

  const visibleReviews = showAll
    ? PATIENT_TESTIMONIALS
    : PATIENT_TESTIMONIALS.slice(safeIndex, safeIndex + cardsPerView);

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev <= 0 ? maxStartIndex : prev - 1));
  };

  const handleNext = () => {
    setCarouselIndex((prev) => (prev >= maxStartIndex ? 0 : prev + 1));
  };

  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 bg-[#F7FAFA] border-t border-[#E6EFEF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#8F6B29] mb-3">
              Patient Stories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#083A3F] tracking-tight text-balance">
              What Our Patients Say About Us
            </h2>
            <p className="mt-3 text-sm text-[#667B80]">
              Supplied patient testimonials shared for Trimurti Dental Clinic.
            </p>
          </div>

          {/* Rating Summary */}
          <div className="flex items-center gap-4 bg-white border border-[#DCE7E7] rounded-2xl px-6 py-4 self-start lg:self-auto shrink-0">
            <div>
              <div className="flex items-center gap-1 text-[#C19A52]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-xs text-[#667B80] mt-1 tabular-nums">
                {CLINIC_INFO.reviewCount} Patient Reviews
              </p>
            </div>
            <div className="h-10 w-px bg-[#E4EEEE]" aria-hidden="true" />
            <div className="tabular-nums">
              <span className="font-display text-3xl font-semibold text-[#083A3F]">
                {CLINIC_INFO.rating}
              </span>
              <span className="text-sm text-[#667B80]">
                {' '}
                / {CLINIC_INFO.ratingOutOf}
              </span>
            </div>
          </div>
        </div>

        {/* Review Cards (Carousel or Full Grid) */}
        <div
          className={`grid gap-5 ${
            showAll
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : cardsPerView === 1
              ? 'grid-cols-1'
              : cardsPerView === 2
              ? 'grid-cols-2'
              : 'grid-cols-3'
          }`}
        >
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl border border-[#DCE7E7] p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:border-[#0B4F55]/35"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-0.5 text-[#C19A52]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote
                    className="w-5 h-5 text-[#D8E5E6]"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="text-sm sm:text-[15px] leading-[1.7] text-[#31474B]">
                  “{review.text}”
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EFF4F4] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-full bg-[#EDF5F5] text-[#0B4F55] font-display font-semibold text-sm flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {review.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#083A3F] truncate">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#667B80] truncate">
                      {review.focus}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Navigation & Expand Toggle */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {!showAll ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous reviews"
                className="w-10 h-10 rounded-full bg-white border border-[#D4E2E3] hover:border-[#0B4F55] text-[#083A3F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>
              <span className="text-xs sm:text-sm text-[#4B5F63] tabular-nums">
                Showing {safeIndex + 1}–
                {Math.min(safeIndex + cardsPerView, totalReviews)} of{' '}
                {totalReviews} supplied testimonials
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next reviews"
                className="w-10 h-10 rounded-full bg-white border border-[#D4E2E3] hover:border-[#0B4F55] text-[#083A3F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-[#4B5F63] tabular-nums">
              Displaying all {totalReviews} supplied patient testimonials
            </p>
          )}

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B4F55] hover:bg-[#083A3F] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>
              {showAll
                ? 'Show Fewer Reviews'
                : `Read More Reviews (${totalReviews})`}
            </span>
            {showAll ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
