import React, { useRef, useEffect } from "react";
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

  useEffect(() => {
    if (swiperRef.current && viewedIndex !== null) {
      swiperRef.current.slideTo(viewedIndex);
    }
  }, [viewedIndex]);

  if (viewedIndex === null) return null;

  const currentPhoto = photos[viewedIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4"
      onClick={closePhotoView}
    >
      <div
        className="relative flex items-center justify-center w-full max-w-7xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Custom Navigation Buttons - Only visible on mobile/tablet (hidden on lg+) */}
        {viewedIndex > 0 && (
          <button
            className="absolute top-1/2 -left-2 sm:-left-4 h-10 w-10 sm:h-12 sm:w-12 -translate-y-1/2 flex lg:hidden rounded-full bg-black/80 hover:bg-black text-white active:scale-95 hover:scale-110 transition-all duration-300 backdrop-blur-md shadow-xl items-center justify-center z-30 touch-manipulation"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              if (swiperRef.current) swiperRef.current.slidePrev();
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
              if (swiperRef.current) swiperRef.current.slideNext();
            }}
          >
            <span className="text-lg sm:text-xl">❯</span>
          </button>
        )}

        <Swiper
          modules={[Navigation, Keyboard]}
          navigation={false}
          keyboard={{
            enabled: true,
          }}
          initialSlide={viewedIndex}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setViewedIndex(swiper.activeIndex)}
          className="w-full"
        >
          {photos.map((photo, index) => (
            <SwiperSlide key={photo.key}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="relative bg-white dark:bg-gray-800 border-2 sm:border-4 border-black dark:border-gray-700 rounded-xl sm:rounded-2xl shadow-2xl p-1 sm:p-2 md:p-3 max-w-full max-h-[95vh] sm:max-h-full"
              >
                <img
                  src={photo.url}
                  alt={`Photo ${index + 1} of ${photos.length}`}
                  className="w-full h-auto max-h-[85vh] sm:max-h-[80vh] md:max-h-[75vh] object-contain rounded-lg sm:rounded-xl"
                  draggable={false}
                  loading="eager"
                />

                {/* CLOSE BUTTON */}
                <button
                  onClick={closePhotoView}
                  className="absolute top-2 right-2 sm:top-3 sm:right-3 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-black/80 hover:bg-black active:bg-black/90 text-white rounded-lg sm:rounded-xl text-lg sm:text-xl md:text-2xl font-bold shadow-2xl transition-all duration-200 z-30 flex items-center justify-center touch-manipulation"
                  aria-label="Close"
                >
                  ✕
                </button>

                {/* PHOTO COUNTER */}
                <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium z-20">
                  {index + 1} / {photos.length}
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* SELECT / DESELECT BUTTON */}
        {currentPhoto && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => toggleSelectPhoto(currentPhoto)}
            className={`absolute -bottom-12 sm:-bottom-16 left-1/2 -translate-x-1/2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-semibold shadow-lg transition-all duration-200 text-sm sm:text-base z-10 touch-manipulation active:scale-95 ${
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

        {/* SWIPE HINT - Mobile Only, blinking, disappears after 10 seconds */}
        {showSwipeHint && (
          <motion.div
            animate={{
              opacity: [1, 0.3, 1],
            }}
            transition={{
              duration: 2,
              repeat: 4, // 4 cycles = 8 seconds, plus initial 2 = 10 seconds
              ease: "easeInOut",
            }}
            className="xl:hidden absolute bottom-20 left-1/2 -translate-x-1/2 text-white/60 text-xs text-center z-10 pointer-events-none"
          >
            <p className="mb-1">Swipe left/right to navigate</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default PhotoViewer;

