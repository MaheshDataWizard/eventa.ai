import React, { useRef, useEffect, useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";

const PhotoViewer = ({
  photos,
  viewedIndex,
  setViewedIndex,
  selectedPhotos,
  toggleSelectPhoto,
  closePhotoView,
  showSwipeHint,
}) => {
  const swiperRef = useRef(null);
  const startY = useRef(0);
  const startX = useRef(0);
  const [isDraggingVertically, setIsDraggingVertically] = useState(false);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (swiperRef.current && viewedIndex !== null) {
      swiperRef.current.slideTo(viewedIndex, 0);
    }
  }, [viewedIndex]);

  // Reset rotation when changing photos
  useEffect(() => {
    setRotation(0);
  }, [viewedIndex]);

  /* ---------------- Touch logic ---------------- */
  const handleTouchStart = (e) => {
    startY.current = e.touches[0].clientY;
    startX.current = e.touches[0].clientX;
    setIsDraggingVertically(false);
  };

  const handleTouchMove = (e) => {
    const dy = e.touches[0].clientY - startY.current;
    const dx = e.touches[0].clientX - startX.current;
    if (Math.abs(dy) > Math.abs(dx) && dy > 120) {
      setIsDraggingVertically(true);
      closePhotoView();
    }
  };

  const handleTouchEnd = () => setIsDraggingVertically(false);

  /* ---------------- Keyboard ---------------- */
  const handleKeyDown = useCallback(
    (e) => {
      if (viewedIndex === null) return;
      if (e.key === "Escape") closePhotoView();
      else if (e.key === "ArrowLeft" && viewedIndex > 0)
        setViewedIndex(viewedIndex - 1);
      else if (e.key === "ArrowRight" && viewedIndex < photos.length - 1)
        setViewedIndex(viewedIndex + 1);
      else if (e.key === " ") {
        e.preventDefault();
        toggleSelectPhoto(photos[viewedIndex]);
      }
    },
    [viewedIndex, photos, setViewedIndex, toggleSelectPhoto, closePhotoView]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (viewedIndex === null) return null;
  const currentPhoto = photos[viewedIndex];

  return (
    <>
      <style>{`
        .swiper-wrapper {
          display: flex !important;
          align-items: center !important;
          height: 100% !important;
        }
      `}</style>
      <motion.div
        className="fixed inset-0 bg-black/95 backdrop-blur-md z-100 flex flex-col items-center justify-center p-4 md:p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closePhotoView}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="relative w-full max-w-7xl flex flex-col items-center justify-center h-full"
          onClick={(e) => e.stopPropagation()}
        >
          {/* ================= IMAGE AREA ================= */}
          <div className="w-full flex-1 flex items-center justify-center">
            {/* ---------- Desktop (Side-by-Side) ---------- */}
            <div className="hidden xl:flex items-center justify-center gap-8 w-full">
              {/* Previous Thumbnail */}
              <div className="w-64 shrink-0 flex justify-end">
                {viewedIndex > 0 && (
                  <motion.div
                    onClick={() => setViewedIndex(viewedIndex - 1)}
                    whileHover={{ scale: 1.05 }}
                    className="cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
                  >
                    <div className="bg-white/10 border-2 border-white/20 rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={photos[viewedIndex - 1].url}
                        className="w-48 h-40 object-cover"
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              {/* MAIN IMAGE (Desktop) */}
              <div className="flex-1 flex items-center justify-center">
                <div className="inline-flex bg-white dark:bg-gray-800 border-[6px] border-white/90 rounded-[2.5rem] shadow-3xl overflow-hidden transition-all duration-300">
                  <img
                    src={currentPhoto.url}
                    className="max-h-[75vh] max-w-full w-auto object-contain block"
                    style={{ transform: `rotate(${rotation}deg)` }}
                    draggable={false}
                  />
                </div>
              </div>

              {/* Next Thumbnail */}
              <div className="w-64 shrink-0 flex justify-start">
                {viewedIndex < photos.length - 1 && (
                  <motion.div
                    onClick={() => setViewedIndex(viewedIndex + 1)}
                    whileHover={{ scale: 1.05 }}
                    className="cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
                  >
                    <div className="bg-white/10 border-2 border-white/20 rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={photos[viewedIndex + 1].url}
                        className="w-48 h-40 object-cover"
                      />
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* ---------- Mobile / Tablet (Swiper) ---------- */}
            <div className="xl:hidden w-full h-full flex items-center justify-center">
              <Swiper
                modules={[Keyboard, FreeMode]}
                initialSlide={viewedIndex}
                onSwiper={(s) => (swiperRef.current = s)}
                onSlideChange={(s) => setViewedIndex(s.activeIndex)}
                allowTouchMove={!isDraggingVertically}
                className="w-full h-full"
              >
                {photos.map((photo) => (
                  <SwiperSlide
                    key={photo.key}
                    className="!flex !justify-center !items-center"
                  >
                    <div className="inline-flex bg-white dark:bg-gray-900 border-4 border-white/80 rounded-3xl shadow-2xl overflow-hidden">
                      <img
                        src={photo.url}
                        className="items-center max-h-[65vh] md:max-h-[70vh] max-w-[90vw] w-auto object-contain block"
                        style={{ transform: `rotate(${rotation}deg)` }}
                        draggable={false}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* ================= CONTROLS ================= */}
          <div className="flex items-center justify-center gap-4 mt-8 w-full">
            <button
              onClick={() => viewedIndex > 0 && setViewedIndex(viewedIndex - 1)}
              disabled={viewedIndex === 0}
              className="h-12 w-12 bg-white/10 hover:bg-white/20 text-white rounded-2xl disabled:opacity-20 transition-all backdrop-blur-md border border-white/10"
            >
              ❮
            </button>

            <button
              onClick={() => setRotation((prev) => (prev + 90) % 360)}
              title="Rotate image (90°)"
              className="h-12 w-12 bg-white/10 hover:bg-white/20 text-white rounded-2xl transition-all backdrop-blur-md border border-white/10 flex items-center justify-center active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>

            <button
              onClick={() => toggleSelectPhoto(currentPhoto)}
              className={`px-8 py-3 rounded-2xl font-bold text-white shadow-lg transition-all active:scale-95 ${
                selectedPhotos.some((p) => p.key === currentPhoto.key)
                  ? "bg-red-500 hover:bg-red-600 ring-4 ring-red-500/20"
                  : "bg-green-500 hover:bg-green-600 ring-4 ring-green-500/20"
              }`}
            >
              {selectedPhotos.some((p) => p.key === currentPhoto.key)
                ? "✕ Deselect"
                : "+ Select"}
            </button>

            <button
              onClick={() =>
                viewedIndex < photos.length - 1 &&
                setViewedIndex(viewedIndex + 1)
              }
              disabled={viewedIndex === photos.length - 1}
              className="h-12 w-12 bg-white/10 hover:bg-white/20 text-white rounded-2xl disabled:opacity-20 transition-all backdrop-blur-md border border-white/10"
            >
              ❯
            </button>

            <button
              onClick={closePhotoView}
              className="h-12 w-12 bg-white/10 hover:bg-red-500 text-white rounded-2xl transition-all backdrop-blur-md border border-white/10"
            >
              ✕
            </button>
          </div>
        </div>
      </motion.div>

      {/* Swipe Hint */}
      {showSwipeHint && (
        <motion.div
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="fixed -bottom-18 left-1/2 -translate-x-1/2 text-white/60 text-[10px] uppercase tracking-widest text-center z-110 xl:hidden pointer-events-none"
        >
          <p>Swipe to navigate • Pull down to close</p>
        </motion.div>
      )}
    </>
  );
};

export default PhotoViewer;
