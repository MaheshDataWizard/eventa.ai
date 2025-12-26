import React, { useState } from "react";
import { motion } from "motion/react";
import { useParams, useNavigate } from "react-router-dom";

import PhotoCardWithPayment from "../components/PhotoCardWithPayment.jsx";
import Pagination from "../components/Pagination.jsx";
import GalleryHeader from "../components/gallery/GalleryHeader.jsx";
import PhotoViewer from "../components/gallery/PhotoViewer.jsx";
import ThemeToggleBtn from "../components/ThemeToggleBtn.jsx";
import Footer from "../components/Footer.jsx";
import { useAppContext } from "../context/AppContext";
import { useGalleryData } from "../hooks/useGalleryData.js";
import { usePayment } from "../hooks/usePayment.js";
import { usePhotoViewer } from "../hooks/usePhotoViewer.js";
import { ITEMS_PER_PAGE } from "../constants/gallery.js";

const Gallery = () => {
  const { shareCode } = useParams();
  const navigate = useNavigate();
  const { backendUrl } = useAppContext();

  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [page, setPage] = useState(1);

  const {
    photos,
    eventInfo,
    loading,
    error,
    cacheStatus,
    preloadProgress,
  } = useGalleryData(shareCode, backendUrl);

  const {
    viewedIndex,
    showSwipeHint,
    handleViewPhoto,
    closePhotoView,
    setViewedIndex,
  } = usePhotoViewer(photos);

  const {
    isPaying,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
    paymentStatus,
    totalAmount,
    handlePayment,
  } = usePayment(selectedPhotos, shareCode, backendUrl);

  const toggleSelectPhoto = (photo) => {
    setSelectedPhotos((prev) =>
      prev.some((p) => p.key === photo.key)
        ? prev.filter((p) => p.key !== photo.key)
        : [...prev, photo]
    );
  };

  const currentPhotos = photos.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  /* ---------------- KEYBOARD NAVIGATION ---------------- */
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (viewedIndex === null) return;

      switch (e.key) {
        case "Escape":
          closePhotoView();
          break;
        case " ":
        case "Enter":
          toggleSelectPhoto(photos[viewedIndex]);
          e.preventDefault();
          break;
        default:
          break;
      }
    };

    if (viewedIndex !== null) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [viewedIndex, photos]);

  /* ---------------- ERROR ---------------- */
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Event Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            The event you're looking for doesn't exist or is no longer
            available.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen px-3 sm:px-6 py-6 bg-gray-50 dark:bg-gray-900 text-black dark:text-white relative">
      {/* Theme Toggle - Top right */}
      <div className="fixed top-4 right-4 z-40">
        <ThemeToggleBtn />
      </div>

      {/* CACHE STATUS - Top-right corner */}
      {cacheStatus === "checking" && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed top-4 right-2 sm:top-6 sm:right-4 bg-blue-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm z-50 animate-pulse shadow-lg"
        >
          Checking cache...
        </motion.div>
      )}
      {cacheStatus === "cached" && preloadProgress > 0 && preloadProgress < 100 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed top-4 right-2 sm:top-6 sm:right-4 bg-blue-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm z-50 shadow-lg"
        >
          Caching images... {preloadProgress}%
        </motion.div>
      )}
      {cacheStatus === "cached" && (preloadProgress === 0 || preloadProgress === 100) && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed top-4 right-2 sm:top-6 sm:right-4 bg-green-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm z-50 shadow-lg"
        >
          {preloadProgress === 100 ? "All cached! ⚡" : "Cached! ⚡"}
        </motion.div>
      )}

      <GalleryHeader
        eventInfo={eventInfo}
        selectedPhotos={selectedPhotos}
        totalAmount={totalAmount}
        selectedPaymentMethod={selectedPaymentMethod}
        setSelectedPaymentMethod={setSelectedPaymentMethod}
        isPaying={isPaying}
        paymentStatus={paymentStatus}
        handlePayment={handlePayment}
      />

      {/* GALLERY GRID */}
      <div className="max-w-7xl mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
              Loading photos...
            </p>
          </div>
        ) : currentPhotos.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
              No photos available
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2 sm:gap-3 md:gap-4"
          >
            {currentPhotos.map((photo, index) => (
              <motion.div
                key={photo.key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="w-full"
              >
                <PhotoCardWithPayment
                  photo={photo}
                  selected={selectedPhotos.some((p) => p.key === photo.key)}
                  onToggleSelect={() => toggleSelectPhoto(photo)}
                  onView={handleViewPhoto}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* PAGINATION */}
      {photos.length > ITEMS_PER_PAGE && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 sm:mt-10 flex justify-center"
        >
          <Pagination
            currentPage={page}
            totalPages={Math.ceil(photos.length / ITEMS_PER_PAGE)}
            onPageChange={setPage}
          />
        </motion.div>
      )}

      {/* PHOTO VIEWER */}
      <PhotoViewer
        photos={photos}
        viewedIndex={viewedIndex}
        setViewedIndex={setViewedIndex}
        selectedPhotos={selectedPhotos}
        toggleSelectPhoto={toggleSelectPhoto}
        closePhotoView={closePhotoView}
        showSwipeHint={showSwipeHint}
      />

      {/* FOOTER */}
      {eventInfo && (
        <Footer
          photographerInfo={{
            name: eventInfo.photographer,
            email: "contact@eventa.ai",
            phone: "+91 9876543210",
            socialMedia: {
              facebook: "https://facebook.com",
              instagram: "https://instagram.com",
              linkedin: "https://linkedin.com",
              twitter: "https://twitter.com",
            },
          }}
        />
      )}
    </div>
  );
};

export default Gallery;
