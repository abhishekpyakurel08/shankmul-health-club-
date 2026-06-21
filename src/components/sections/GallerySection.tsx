import { useState, useEffect, useCallback } from "react";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import galleryDataRaw from "@/data/galleryData.json";

interface GalleryImage {
  src: string;
  cat: string;
  title?: string;
  alt: string;
}

const GallerySection = () => {
  const images = galleryDataRaw as GalleryImage[];

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(images.map((img) => img.cat))),
  ];

  const filteredImages =
    selectedCategory === "All"
      ? images
      : images.filter((img) => img.cat === selectedCategory);

  const currentImage =
    lightboxIndex !== null ? filteredImages[lightboxIndex] : null;
  const hasMultiple = filteredImages.length > 1;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goToPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return prev;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const goToNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return prev;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [selectedCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, goToPrev, goToNext]);

  return (
    <section
      id="gallery"
      className="py-16 md:py-32 px-4 sm:px-6 bg-slate-50 overflow-hidden"
    >
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-brand-orange font-bold tracking-wider uppercase text-sm mb-2 block">
            Visual Tour
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 text-slate-900">
            Gallery
          </h2>
          <p className="text-slate-600 text-lg">
            Promotions, offers, and moments from Shankhamul Health Club.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex overflow-x-auto gap-3 mb-10 pb-3 hide-scrollbar -mx-4 sm:mx-0 px-4 sm:px-0 sm:flex-wrap sm:justify-center"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all border shrink-0 ${
                selectedCategory === cat
                  ? "bg-brand-orange text-white shadow-xl shadow-brand-orange/20 border-brand-orange scale-105"
                  : "bg-white text-slate-600 hover:bg-slate-100 border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                key={img.src}
                onClick={() => setLightboxIndex(index)}
                className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-xl bg-slate-200 break-inside-avoid"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px] flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
                    <ZoomIn size={18} /> View Full Size
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
                  {img.title && (
                    <p className="text-white font-bold text-sm md:text-base mb-1">
                      {img.title}
                    </p>
                  )}
                  <span className="bg-brand-orange text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg inline-block">
                    {img.cat}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {currentImage && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-8"
            onClick={closeLightbox}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              className="absolute top-6 right-6 md:top-8 md:right-8 text-white/50 hover:text-white transition-colors p-2 z-20"
              aria-label="Close gallery view"
            >
              <X size={32} />
            </button>

            {hasMultiple && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goToPrev();
                  }}
                  className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all hover:scale-105 backdrop-blur-sm"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goToNext();
                  }}
                  className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all hover:scale-105 backdrop-blur-sm"
                  aria-label="Next image"
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}

            <div
              className="relative z-10 flex flex-col items-center max-w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col items-center gap-2 mb-4 text-center px-14">
                {currentImage.title && (
                  <p className="text-white font-bold text-lg md:text-xl">
                    {currentImage.title}
                  </p>
                )}
                {hasMultiple && (
                  <p className="text-white/60 text-sm font-medium">
                    {lightboxIndex + 1} / {filteredImages.length}
                  </p>
                )}
              </div>

              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage.src}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  src={currentImage.src}
                  alt={currentImage.alt}
                  className="max-w-full max-h-[75vh] md:max-h-[80vh] object-contain rounded-lg shadow-2xl"
                />
              </AnimatePresence>

              <span className="mt-4 text-white/50 text-xs font-bold uppercase tracking-widest">
                {currentImage.cat}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
