import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { INITIAL_GALLERY_ITEMS, type GalleryItem } from '../data/clinicData';

export function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL_GALLERY_ITEMS);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [replaceTargetId, setReplaceTargetId] = useState<string | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  const triggerReplace = (id: string) => {
    setReplaceTargetId(id);
    fileInputRef.current?.click();
  };

  const handleReplaceFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/') || !replaceTargetId) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const nextSrc = reader.result;
        setItems((prev) =>
          prev.map((item) =>
            item.id === replaceTargetId
              ? {
                  ...item,
                  src: nextSrc,
                  caption: 'Custom clinic photograph previewed locally in browser.',
                }
              : item
          )
        );
        setBrokenIds((prev) => ({ ...prev, [replaceTargetId]: false }));
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsDataURL(file);
  };

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const hasCustomPhotos = items.some(
    (item, idx) => item.src !== INITIAL_GALLERY_ITEMS[idx].src
  );

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 bg-white border-t border-[#EDF2F2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#8F6B29] mb-3">
              Visual Preview Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#083A3F] tracking-tight">
              Clinic &amp; Dental Care Gallery
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5F63] leading-relaxed">
              The visuals below are illustrative reference photographs showing
              modern dental environments and treatments. They are not presented
              as actual clinic photographs and can be replaced with Trimurti
              Dental Clinic photos anytime.
            </p>
          </div>

          {hasCustomPhotos && (
            <button
              type="button"
              onClick={() => {
                setItems(INITIAL_GALLERY_ITEMS);
                setBrokenIds({});
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#DCE7E7] text-xs font-semibold text-[#0B4F55] hover:bg-[#F5F9F9] transition-colors cursor-pointer shrink-0 self-start md:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restore Preview Gallery</span>
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleReplaceFile}
          className="hidden"
          aria-label="Replace gallery image with clinic photograph"
        />

        {/* Responsive Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, idx) => {
            const isBroken = brokenIds[item.id];
            return (
              <figure
                key={item.id}
                className={`group relative rounded-2xl overflow-hidden border border-[#DCE7E7] bg-[#F2F7F7] flex flex-col ${
                  idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden cursor-pointer ${
                    idx === 0
                      ? 'aspect-[16/9] lg:aspect-[16/8.6]'
                      : 'aspect-[4/3]'
                  }`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {!isBroken ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenIds((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0B4F55] to-[#136F77] flex items-center justify-center p-6 text-center text-white">
                      <span className="font-display text-lg">{item.title}</span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#083A3F]/80 via-[#083A3F]/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(idx);
                    }}
                    aria-label={`Open ${item.title} in lightbox`}
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-[#083A3F] flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
                  >
                    <Expand className="w-4 h-4" />
                  </button>

                  <figcaption className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium tracking-wide text-[#E5CFA0]">
                        {item.category} · Preview
                      </p>
                      <p className="font-display text-lg sm:text-xl font-medium text-white mt-0.5 leading-snug">
                        {item.title}
                      </p>
                    </div>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-[#667B80]">
          Tip: Click any image to open the full-screen viewer, or swap a photo
          locally inside the viewer to preview your own clinic photography.
        </p>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#052326]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="text-xs text-[#E5CFA0] tabular-nums">
                  {activeIndex + 1} / {items.length} · {activeItem.category}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-medium">
                  {activeItem.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => triggerReplace(activeItem.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Replace Photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-[#083A3F] border border-white/10 max-h-[70vh] flex items-center justify-center">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + items.length) % items.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#083A3F] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % items.length)
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#083A3F] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-white/80 text-center max-w-2xl mx-auto">
              {activeItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
