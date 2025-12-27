import React, { useRef, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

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

  useEffect(() => {
    if (swiperRef.current && viewedIndex !== null) {
      swiperRef.current.slideTo(viewedIndex);
    }
  }, [viewedIndex]);

  // ✅ MOBILE DRAG-TO-CLOSE
  const handleTouchStart = useCallback((e) => {
    startY.current = e.touches[0].clientY;
  }, []);

  const handleTouchMove = useCallback((e) => {
    const currentY = e.touches[0].clientY;
    const deltaY = currentY - startY.current;
    
    // Close if dragged down more than 100px
    if (deltaY > 100) {
      closePhotoView();
    }
  }, [closePhotoView]);

  // ✅ KEYBOARD HANDLER
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") {
        closePhotoView();
      } else if (e.key === "ArrowLeft" && viewedIndex > 0) {
        setViewedIndex(viewedIndex - 1);
      } else if (e.key === "ArrowRight" && viewedIndex < photos.length - 1) {
        setViewedIndex(viewedIndex + 1);
      } else if (e.key === " ") {
        e.preventDefault();
        toggleSelectPhoto(photos[viewedIndex]);
      }
    },
    [viewedIndex, photos.length, setViewedIndex, toggleSelectPhoto, closePhotoView]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (viewedIndex === null) return null;

  const currentPhoto = photos[viewedIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 touch-action-pan-y"
      onClick={closePhotoView}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      <div
        className="relative flex items-center justify-center w-full max-w-7xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ✅ CAROUSEL - XL+ ONLY */}
        <div className="hidden xl:flex w-full max-w-6xl gap-6 items-center justify-center">
          {/* PREV THUMBNAIL */}
          {viewedIndex > 0 && (
            <motion.div
              className="shrink-0 cursor-pointer hover:scale-105 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              onClick={() => setViewedIndex(viewedIndex - 1)}
            >
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-white/50 rounded-2xl shadow-2xl p-3 hover:shadow-3xl">
                <img
                  src={photos[viewedIndex - 1].url}
                  alt="Previous"
                  className="w-72 h-64 sm:w-80 sm:h-72 object-cover rounded-xl"
                  draggable={false}
                />
              </div>
            </motion.div>
          )}

          {/* MAIN XL CAROUSEL */}
          <Swiper
            modules={[Navigation, Keyboard]}
            navigation={false}
            keyboard={{ enabled: true }}
            initialSlide={viewedIndex}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setViewedIndex(swiper.activeIndex)}
            className="w-96 sm:w-[500px] max-w-sm flex-shrink-0"
            breakpoints={{
              1280: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
            }}
          >
            {photos.map((photo, index) => (
              <SwiperSlide key={photo.key}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-4 border-white/70 rounded-3xl shadow-3xl p-4 max-h-[80vh]"
                >
                  <img
                    src={photo.url}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-auto max-h-[70vh] object-contain rounded-2xl"
                    draggable={false}
                    loading="eager"
                  />

                  {/* XL COUNTER */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-xl text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-2xl border-2 border-white/40">
                    {index + 1} / {photos.length}
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* NEXT THUMBNAIL */}
          {viewedIndex < photos.length - 1 && (
            <motion.div
              className="shrink-0 cursor-pointer hover:scale-105 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              onClick={() => setViewedIndex(viewedIndex + 1)}
            >
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-white/50 rounded-2xl shadow-2xl p-3 hover:shadow-3xl">
                <img
                  src={photos[viewedIndex + 1].url}
                  alt="Next"
                  className="w-72 h-64 sm:w-80 sm:h-72 object-cover rounded-xl"
                  draggable={false}
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* ✅ MOBILE/TABLET VIEW */}
        <div className="xl:hidden w-full flex flex-col items-center gap-4 relative">
          {/* Mobile Navigation Buttons */}
          {viewedIndex > 0 && (
            <button
              className="absolute top-1/2 -left-2 sm:-left-4 h-10 w-10 sm:h-12 sm:w-12 -translate-y-1/2 flex lg:hidden rounded-full bg-black/80 hover:bg-black text-white active:scale-95 hover:scale-110 transition-all duration-300 backdrop-blur-md shadow-xl items-center justify-center z-30 touch-manipulation"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setViewedIndex(viewedIndex - 1);
              }}
            >
              <span className="text-lg sm:text-xl">❮</span>
            </button>
          )}

          {viewedIndex < photos.length - 1 && (
            <button
              className="absolute top-1/2 -right-2 sm:-right-4 h-10 w-10 sm:h-12 sm:w-12 -translate-y-1/2 flex lg:hidden rounded-full bg-black/80 hover:bg-black text-white active:scale-95 hover:scale-110 transition-all duration-300 backdrop-blur-md shadow-xl items-center justify-center z-30 touch-manipulation"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setViewedIndex(viewedIndex + 1);
              }}
            >
              <span className="text-lg sm:text-xl">❯</span>
            </button>
          )}

          {/* Mobile Main Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="relative bg-white dark:bg-gray-800 border-2 sm:border-4 border-black dark:border-gray-700 rounded-xl sm:rounded-2xl shadow-2xl p-1 sm:p-2 md:p-3 max-w-full max-h-[95vh]"
          >
            <img
              src={currentPhoto.url}
              alt={`Photo ${viewedIndex + 1} of ${photos.length}`}
              className="w-full h-auto max-h-[85vh] sm:max-h-[80vh] md:max-h-[75vh] object-contain rounded-lg sm:rounded-xl"
              draggable={false}
              loading="eager"
            />

            {/* Mobile Counter */}
            <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium z-20">
              {viewedIndex + 1} / {photos.length}
            </div>
          </motion.div>
        </div>

        {/* ✅ BOTTOM CONTROLS ROW - All screens */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-3 z-40">
          {/* SELECT/DESLECT BUTTON */}
          {currentPhoto && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => toggleSelectPhoto(currentPhoto)}
              className={`px-4 py-2.5 sm:px-6 sm:py-3 md:px-7 md:py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-200 
                  text-sm sm:text-base md:text-lg z-40 touch-manipulation active:scale-95 min-h-11 ${
                selectedPhotos.some((p) => p.key === currentPhoto.key)
                  ? "bg-red-500 hover:bg-red-600 active:bg-red-700 text-white"
                  : "bg-green-500 hover:bg-green-600 active:bg-green-700 text-white"
              }`}
            >
              {selectedPhotos.some((p) => p.key === currentPhoto.key)
                ? "✓ Deselect"
                : "+ Select"}
            </motion.button>
          )}

          {/* ✅ CLOSE BUTTON - Next to Select (All screens) */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={closePhotoView}
            className="w-12 h-12 bg-gray-800/90 hover:bg-black active:bg-black/90 text-white rounded-2xl text-2xl font-bold shadow-2xl transition-all duration-200 flex items-center justify-center backdrop-blur-md hover:scale-110 active:scale-95 touch-manipulation border border-white/20"
            aria-label="Close"
          >
            ✕
          </motion.button>
        </div>

        {/* ✅ ANIMATED KEYBOARD HINT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{
            opacity: [0, 1, 0.8, 1, 1, 0],
            scale: [0.8, 1.1, 0.95, 1.05, 1, 1],
          }}
          transition={{
            opacity: { duration: 8, times: [0, 0.1, 0.2, 0.4, 0.9, 1], repeat: 1 },
            scale: { duration: 10, times: [0, 0.15, 0.3, 0.6, 0.85, 1], repeat: 1 },
            delay: 0.3,
          }}
          className="absolute top-4 left-4 bg-gradient-to-r from-black/90 to-gray-900/90 backdrop-blur-xl text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-2xl border border-white/20 z-50 pointer-events-none hidden lg:flex"
        >
          <div className="flex items-center gap-4 text-center">
            <span className="bg-white/20 px-3 py-1 rounded-lg backdrop-blur-sm border border-white/30 animate-pulse">
              <kbd className="font-mono text-xs">ESC</kbd>
              <br />
              <span className="text-[10px]">Close</span>
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-lg backdrop-blur-sm border border-white/30 animate-pulse">
              <kbd className="font-mono text-xs">← →</kbd>
              <br />
              <span className="text-[10px]">Navigate</span>
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-lg backdrop-blur-sm border border-white/30 animate-pulse">
              <kbd className="font-mono text-xs">Space</kbd>
              <br />
              <span className="text-[10px]">Select</span>
            </span>
          </div>
        </motion.div>

        {/* SWIPE HINT - Mobile Only */}
        {showSwipeHint && (
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: 4, ease: "easeInOut" }}
            className="xl:hidden absolute bottom-32 left-1/2 -translate-x-1/2 text-white/60 text-xs text-center z-10 pointer-events-none"
          >
            <p>👇 Drag down to close</p>
            <p className="text-[11px] mt-1">Swipe ←→ to navigate</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default PhotoViewer;
