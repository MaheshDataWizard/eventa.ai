import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useParams, useNavigate } from "react-router-dom";

import PhotoCardWithPayment from "../components/PhotoCardWithPayment.jsx";
import Pagination from "../components/Pagination.jsx";
import GalleryHeader from "../components/gallery/GalleryHeader.jsx";
import PhotoViewer from "../components/gallery/PhotoViewer.jsx";
import Footer from "../components/Footer.jsx";
import LoginModal from "../components/auth/LoginModal.jsx";
import { useAppContext } from "../context/AppContext";
import { useGalleryData } from "../hooks/useGalleryData.js";
import { usePayment } from "../hooks/usePayment.js";
import { usePhotoViewer } from "../hooks/usePhotoViewer.js";
import FullPageLoader from "../components/FullPageLoader.jsx";
import ShareModal from "../components/gallery/ShareModal.jsx";
import axios from "axios";
import toast from "react-hot-toast";

const Gallery = () => {
  const { shareCode } = useParams();
  const navigate = useNavigate();
  const { backendUrl, user } = useAppContext();

  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);

  /* ---------------- SHARE MODAL ---------------- */
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [photosToShare, setPhotosToShare] = useState([]);

  const handleShare = (photos) => {
    setPhotosToShare(photos);
    setIsShareModalOpen(true);
  };

  // ✅ PERFECT ROUTE DETECTION
  const isPrivateRoute = shareCode?.startsWith('private_') || false;
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const {
    photos,
    eventInfo,
    loading,
    error,
    cacheStatus,
    preloadProgress,
    routeType,
    pagination,
  } = useGalleryData(shareCode, backendUrl, isPrivateRoute, page, refreshKey);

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

  // Interactive confirmation using react-hot-toast
  const confirmToast = (message) => {
    return new Promise((resolve) => {
      const id = toast.custom(
        (t) => (
          <div className="max-w-sm w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-3 flex flex-col gap-3">
            <div className="text-sm text-gray-800 dark:text-gray-100 font-medium">{message}</div>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(false);
                }}
                className="px-3 py-1.5 rounded-md bg-gray-100 dark:bg-gray-700 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(true);
                }}
                className="px-3 py-1.5 rounded-md bg-red-600 text-white text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ),
        { duration: Infinity }
      );
    });
  };

  const handleDeletePhotos = async (keys) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    const ok = await confirmToast(`Delete ${keys.length} photo(s)? This cannot be undone.`);
    if (!ok) return;

    try {
      await axios.delete(`${backendUrl}/api/images/bulk`, {
        data: { keys },
        withCredentials: true,
      });
      toast.success(`Deleted ${keys.length} photo(s)`);
      // Clear selections that were deleted
      setSelectedPhotos((prev) => prev.filter((p) => !keys.includes(p.key)));
      // trigger refresh
      setRefreshKey((k) => k + 1);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to delete photos");
    }
  };

  const handleDeleteSingle = (photo) => {
    return handleDeletePhotos([photo.key]);
  };

  const handleDeleteSelected = () => {
    const keys = selectedPhotos.map((p) => p.key);
    if (keys.length === 0) return;
    return handleDeletePhotos(keys);
  };

  /* ---------------- KEYBOARD NAVIGATION ---------------- */
  useEffect(() => {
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
      }
    };

    if (viewedIndex !== null) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [viewedIndex, photos, closePhotoView, toggleSelectPhoto]);

  /* ---------------- LOADING ---------------- */
  if (loading) {
    return (
      // 
      <FullPageLoader />
    );
  }

  /* ---------------- PRIVATE EVENT ERROR (PERFECT) ---------------- */
  if (error) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center py-8 px-4 sm:px-6">
        <div className="w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 dark:border-gray-700/50 p-6 sm:p-8 overflow-hidden relative"
          >
            {/* linear Border */}
            <div className="absolute inset-0 rounded-3xl bg-linear-to-r from-blue-500/10 via-purple-500/10 to-indigo-500/10 -m-1" />

            {/* Icon */}
            <div className="relative z-10 w-16 h-16 mx-auto mb-5 bg-linear-to-br from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-xl">
              <svg className="w-8 h-8 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>

            {/* Title */}
            <h2 className="relative z-10 text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 text-center leading-tight">
              Private Gallery
            </h2>

            {/* Message */}
            <p className="relative z-10 text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-6 text-center leading-relaxed px-2">
              {error}
            </p>

            {/* Buttons */}
            <div className="relative z-10 space-y-3">
              <button
                onClick={() => setShowLoginModal(true)}
                className="w-full py-3 px-4 bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 active:scale-[0.98] transition-all duration-200 text-sm sm:text-base focus:ring-4 focus:ring-blue-500/50"
              >
                🔐 Log In to View
              </button>

              <button
                onClick={() => navigate(-1)}
                className="w-full py-3 px-4 bg-white/60 dark:bg-gray-700/60 hover:bg-white dark:hover:bg-gray-600 border-2 border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-200 font-semibold rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 text-sm sm:text-base backdrop-blur-sm"
              >
                ← Go Back
              </button>
            </div>
          </motion.div>
        </div>

        {/* Login Modal */}
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onSuccess={() => window.location.reload()}
        />
      </div>
    );
  }

  /* ---------------- NO PHOTOS ---------------- */
  if (photos.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4">
        <div className="text-center p-8 max-w-md">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">No Photos Yet</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">This event has no photos uploaded yet. Check back later!</p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            ← Back
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- SHARE MODAL ---------------- */
  /* ---------------- MAIN UI ---------------- */
  return (
    <div className="min-h-screen px-3 sm:px-6 py-6 bg-gray-50 dark:bg-gray-900 text-black dark:text-white relative">
      <div className="hidden">
        {/* Cache Status */}
        {cacheStatus === "checking" && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed top-20 right-2 sm:top-24 sm:right-4 bg-blue-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm z-50 animate-pulse shadow-lg"
          >
            Checking cache...
          </motion.div>
        )}
        {cacheStatus === "cached" && preloadProgress > 0 && preloadProgress < 100 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed top-20 right-2 sm:top-24 sm:right-4 bg-blue-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm z-50 shadow-lg"
          >
            Caching images... {preloadProgress}%
          </motion.div>
        )}
        {cacheStatus === "cached" && (preloadProgress === 0 || preloadProgress === 100) && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed top-20 right-2 sm:top-24 sm:right-4 bg-green-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm z-50 shadow-lg"
          >
            {preloadProgress === 100 ? "All cached! ⚡" : "Cached! ⚡"}
          </motion.div>
        )}
      </div>
      <GalleryHeader
        eventInfo={eventInfo}
        selectedPhotos={selectedPhotos}
        totalAmount={totalAmount}
        selectedPaymentMethod={selectedPaymentMethod}
        setSelectedPaymentMethod={setSelectedPaymentMethod}
        isPaying={isPaying}
        paymentStatus={paymentStatus}
        handlePayment={handlePayment}
        user={user}
        onDeleteSelected={handleDeleteSelected}
        onShare={() => handleShare(selectedPhotos)}
      />

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2 sm:gap-3 md:gap-4"
        >
          {photos.map((photo, index) => (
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
                onDelete={user ? handleDeleteSingle : undefined}
                onShare={user ? () => handleShare([photo]) : undefined}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 sm:mt-10 flex justify-center"
        >
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </motion.div>
      )}

      {/* Photo Viewer */}
      <PhotoViewer
        photos={photos}
        viewedIndex={viewedIndex}
        setViewedIndex={setViewedIndex}
        selectedPhotos={selectedPhotos}
        toggleSelectPhoto={toggleSelectPhoto}
        closePhotoView={closePhotoView}
        showSwipeHint={showSwipeHint}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        selectedPhotos={photosToShare}
        eventUrl={window.location.href}
      />

      {/* Footer */}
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
