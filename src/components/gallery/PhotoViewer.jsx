import React, { useRef, useEffect, useCallback, useState } from "react";
import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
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
  const [isDraggingVertically, setIsDraggingVertically] = useState(false);

  useEffect(() => {
    if (swiperRef.current && viewedIndex !== null) {
      swiperRef.current.slideTo(viewedIndex);
    }
  }, [viewedIndex]);

  // ✅ FIXED MOBILE DRAG-TO-CLOSE (doesn't interfere with swipe)
  const handleTouchStart = useCallback((e) => {
    startY.current = e.touches[0].clientY;
    setIsDraggingVertically(false);
  }, []);

  const handleTouchMove = useCallback(
    (e) => {
      const currentY = e.touches[0].clientY;
      const deltaY = currentY - startY.current;
      const deltaX = Math.abs(e.touches[0].clientX - startY.current);

      // Only detect vertical drag if more vertical than horizontal
      if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 20) {
        setIsDraggingVertically(true);
        // Close if dragged down more than 100px
        if (deltaY > 100) {
          closePhotoView();
        }
      }
    },
    [closePhotoView]
  );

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
    [
      viewedIndex,
      photos.length,
      setViewedIndex,
      toggleSelectPhoto,
      closePhotoView,
    ]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (viewedIndex === null) return null;

  const currentPhoto = photos[viewedIndex];

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4"
        onClick={closePhotoView}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        <div
          className="relative flex flex-col items-center justify-center w-full max-w-7xl h-screen max-h-screen"
          onClick={(e) => e.stopPropagation()}
        >
          {/* ✅ CAROUSEL - XL+ ONLY */}
          <div className="hidden xl:flex w-full max-w-6xl gap-6 items-center justify-center flex-1">
            {/* PREV THUMBNAIL */}
            {viewedIndex > 0 && (
              <motion.div
                className="shrink-0 cursor-pointer hover:scale-105 transition-all duration-300 max-h-[70vh]"
                whileHover={{ scale: 1.05 }}
                onClick={() => setViewedIndex(viewedIndex - 1)}
              >
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-white/50 rounded-2xl shadow-2xl p-3 hover:shadow-3xl max-h-full">
                  <img
                    src={photos[viewedIndex - 1].url}
                    alt="Previous"
                    className="w-72 h-64 max-h-full object-cover rounded-xl"
                    draggable={false}
                  />
                </div>
              </motion.div>
            )}

            {/* MAIN XL CAROUSEL */}
            <Swiper
              modules={[Navigation, Keyboard, FreeMode]}
              navigation={false}
              keyboard={{ enabled: true }}
              freeMode={{ enabled: true, momentum: false }}
              initialSlide={viewedIndex}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              onSlideChange={(swiper) => setViewedIndex(swiper.activeIndex)}
              className="w-96 max-w-sm shrink-0 max-h-[70vh]"
              breakpoints={{
                1280: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
              }}
            >
              {photos.map((photo, index) => (
                <SwiperSlide key={photo.key}>
                  {/* MAIN XL CAROUSEL */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-4 border-white/70 rounded-3xl shadow-3xl flex items-center justify-center overflow-hidden max-h-[70vh]" // ✅ removed `p-4`, added `overflow-hidden`
                  >
                    <img
                      src={photo.url}
                      alt={`Photo ${index + 1}`}
                      className="w-full h-full object-contain rounded-2xl" // ✅ was `h-auto max-h-[65vh]`
                      draggable={false}
                      loading="eager"
                    />
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* NEXT THUMBNAIL */}
            {viewedIndex < photos.length - 1 && (
              <motion.div
                className="shrink-0 cursor-pointer hover:scale-105 transition-all duration-300 max-h-[70vh]"
                whileHover={{ scale: 1.05 }}
                onClick={() => setViewedIndex(viewedIndex + 1)}
              >
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-white/50 rounded-2xl shadow-2xl p-3 hover:shadow-3xl max-h-full">
                  <img
                    src={photos[viewedIndex + 1].url}
                    alt="Next"
                    className="w-72 h-64 max-h-full object-cover rounded-xl"
                    draggable={false}
                  />
                </div>
              </motion.div>
            )}
          </div>

          {/* ✅ MOBILE/TABLET VIEW */}
          <div className="xl:hidden w-full -mb-12 flex flex-col items-center gap-4 flex-1 relative max-h-[85vh]">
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
              className="relative bg-white dark:bg-gray-800 border-2 sm:border-4 border-black dark:border-gray-700 
             rounded-xl sm:rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden 
             flex-1 max-h-[75vh]" // ✅ removed paddings, added overflow-hidden
            >
              <img
                src={currentPhoto.url}
                alt={`Photo ${viewedIndex + 1} of ${photos.length}`}
                className="w-full h-full object-contain rounded-lg sm:rounded-xl" // ✅ fills full card height
                draggable={false}
                loading="eager"
              />
            </motion.div>
          </div>

          {/* ✅ FIXED BOTTOM CONTROLS - Always visible */}
          <div className="flex items-center gap-4 px-4 pb-4 z-40 pt-2">
            {/* SELECT/DESLECT BUTTON */}
            {currentPhoto && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => toggleSelectPhoto(currentPhoto)}
                className={`px-4 py-2.5 sm:px-6 sm:py-3 md:px-7 md:py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-200 
                           text-sm sm:text-base md:text-lg z-40 touch-manipulation active:scale-95 flex-1 max-w-xs
                           ${
                             selectedPhotos.some(
                               (p) => p.key === currentPhoto.key
                             )
                               ? "bg-red-500 hover:bg-red-600 active:bg-red-700 text-white shadow-red-500/25"
                               : "bg-green-500 hover:bg-green-600 active:bg-green-700 text-white shadow-green-500/25"
                           }`}
              >
                {selectedPhotos.some((p) => p.key === currentPhoto.key)
                  ? "✓ Deselect"
                  : "+ Select"}
              </motion.button>
            )}

            {/* CLOSE BUTTON */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={closePhotoView}
              className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gray-800/90 hover:bg-black active:bg-black/90 text-white 
                         rounded-2xl text-xl sm:text-2xl md:text-3xl font-bold shadow-2xl transition-all duration-200 
                         flex items-center justify-center backdrop-blur-md hover:scale-110 active:scale-95 touch-manipulation 
                         border border-white/20 flex-shrink-0"
              aria-label="Close"
            >
              ✕
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* ✅ ANIMATED KEYBOARD HINT */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{
          opacity: [0, 1, 0.8, 1, 1, 0],
          scale: [0.8, 1.1, 0.95, 1.05, 1, 1],
        }}
        transition={{
          opacity: {
            duration: 8,
            times: [0, 0.1, 0.2, 0.4, 0.9, 1],
            repeat: 1,
          },
          scale: {
            duration: 10,
            times: [0, 0.15, 0.3, 0.6, 0.85, 1],
            repeat: 1,
          },
          delay: 0.3,
        }}
        className="fixed top-4 left-4 bg-gradient-to-r from-black/90 to-gray-900/90 backdrop-blur-xl text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-2xl border border-white/20 z-60 pointer-events-none hidden lg:flex"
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
          className="fixed bottom-28 left-1/2 -translate-x-1/2 text-white/80 text-xs text-center z-50 pointer-events-none xl:hidden"
        >
          <p>👇 Drag down to close</p>
          <p className="text-[11px] mt-1">Swipe ←→ to navigate</p>
        </motion.div>
      )}
    </>
  );
};

export default PhotoViewer;
