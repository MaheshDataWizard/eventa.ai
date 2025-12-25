import React, { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import PhotoCardWithPayment from "../components/PhotoCardWithPayment.jsx";
import Pagination from "../components/Pagination.jsx";
import { useAppContext } from "../context/AppContext";
import {
  initImageCache,
  getCachedImageUrl,
  fetchAndCacheImage,
  preloadImages,
  clearExpiredCache,
} from "../utils/imageCache.js";

const ITEMS_PER_PAGE = 12;
const PHOTO_PRICE = 10;

// IndexedDB setup for metadata caching (event info, photo list)
const DB_NAME = "PhotoGalleryDB";
const STORE_NAME = "photos";
let db;

const initDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (e) => {
      db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "shareCode" });
      }
    };
  });
};

const cachePhotos = async (shareCode, photos, eventInfo) => {
  if (!db) return;

  const tx = db.transaction(STORE_NAME, "readwrite");
  const store = tx.objectStore(STORE_NAME);
  await store.put({
    shareCode,
    photos,
    eventInfo,
    cachedAt: Date.now(),
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days cache
  });
};

const getCachedPhotos = async (shareCode) => {
  if (!db) return null;

  const tx = db.transaction(STORE_NAME, "readonly");
  const store = tx.objectStore(STORE_NAME);
  const cached = await store.get(shareCode);

  if (cached && cached.expiresAt > Date.now()) {
    return {
      photos: cached.photos,
      eventInfo: cached.eventInfo,
    };
  }
  return null;
};

const Gallery = () => {
  const { shareCode } = useParams();
  const navigate = useNavigate();
  const { backendUrl } = useAppContext();

  const [photos, setPhotos] = useState([]);
  const [eventInfo, setEventInfo] = useState(null);
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isPaying, setIsPaying] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("phonepe");
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [viewedIndex, setViewedIndex] = useState(null);
  const [cacheStatus, setCacheStatus] = useState("checking"); // 'checking', 'cached', 'fetching'
  const [preloadProgress, setPreloadProgress] = useState(0);
  const blobUrlRefs = useRef(new Map()); // Store blob URLs to revoke later

  const totalAmount = selectedPhotos.length * PHOTO_PRICE;

  /* ---------------- INITIALIZE CACHE ---------------- */
  useEffect(() => {
    initDB().catch(console.error);
    initImageCache().catch(console.error);
    // Clean up expired cache on mount
    clearExpiredCache().catch(console.error);
  }, []);

  /* ---------------- CLEANUP BLOB URLS ---------------- */
  useEffect(() => {
    return () => {
      // Revoke all blob URLs on unmount to prevent memory leaks
      blobUrlRefs.current.forEach((url) => {
        if (url && url.startsWith("blob:")) {
          URL.revokeObjectURL(url);
        }
      });
      blobUrlRefs.current.clear();
    };
  }, []);

  /* ---------------- FETCH GALLERY WITH CACHE ---------------- */
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        setCacheStatus("checking");

        // 1. FIRST: Try cache (instant load)
        const cachedData = await getCachedPhotos(shareCode);
        if (cachedData) {
          setEventInfo(cachedData.eventInfo);
          
          // Convert cached photos to use blob URLs from image cache
          const photosWithBlobUrls = await Promise.all(
            cachedData.photos.map(async (photo) => {
              const originalUrl = photo.originalUrl || photo.url; // Preserve original URL
              const blobUrl = await getCachedImageUrl(photo.key);
              if (blobUrl) {
                blobUrlRefs.current.set(photo.key, blobUrl);
                return { ...photo, url: blobUrl, originalUrl, cached: true };
              }
              // If blob not cached, fetch and cache it
              const newBlobUrl = await fetchAndCacheImage(originalUrl, photo.key, shareCode);
              blobUrlRefs.current.set(photo.key, newBlobUrl);
              return { ...photo, url: newBlobUrl, originalUrl, cached: false };
            })
          );
          
          setPhotos(photosWithBlobUrls);
          setCacheStatus("cached");
          toast.success("Loaded from cache! ⚡", { duration: 2000 });

          // Still fetch fresh data in background
          fetchFreshData();
          return;
        }

        // 2. NO CACHE: Fetch from server
        setCacheStatus("fetching");
        const { data } = await axios.get(
          `${backendUrl}/api/public/gallery/${shareCode}`,
          { withCredentials: true }
        );

        if (!data.success) throw new Error(data.message);

        const newEventInfo = {
          eventName: data.event.eventName,
          photographer: data.event.photographer,
          photosCount: data.event.photosCount,
        };

        const newPhotos = data.images.map((img, i) => ({
          id: i + 1,
          key: img.key,
          url: img.url, // Original server URL (will be replaced with blob URLs)
          originalUrl: img.url, // Preserve original URL for fallback
          size: img.size,
        }));

        // 3. CACHE THE METADATA
        setEventInfo(newEventInfo);
        await cachePhotos(shareCode, newPhotos, newEventInfo);
        
        // 4. CONVERT TO BLOB URLS AND CACHE IMAGES
        // First, show photos with server URLs for immediate display
        setPhotos(newPhotos);
        setCacheStatus("cached");
        setLoading(false);

        // Then, preload and cache images in background
        toast.success("Loading images... 📱", { duration: 2000 });
        
        // Preload first batch immediately for visible photos
        const visiblePhotos = newPhotos.slice(0, ITEMS_PER_PAGE * 2);
        const visibleWithBlobs = await Promise.all(
          visiblePhotos.map(async (photo) => {
            const blobUrl = await fetchAndCacheImage(photo.url, photo.key, shareCode);
            blobUrlRefs.current.set(photo.key, blobUrl);
            return { ...photo, url: blobUrl, originalUrl: photo.originalUrl, cached: true };
          })
        );
        
        // Update visible photos with blob URLs
        setPhotos((prev) => {
          const updated = [...prev];
          visibleWithBlobs.forEach((photo) => {
            const index = updated.findIndex((p) => p.key === photo.key);
            if (index !== -1) {
              updated[index] = photo;
            }
          });
          return updated;
        });

        // Preload remaining images in background
        const remainingPhotos = newPhotos.slice(ITEMS_PER_PAGE * 2);
        if (remainingPhotos.length > 0) {
          preloadImages(
            remainingPhotos.map((p) => ({ key: p.key, url: p.url })),
            shareCode,
            (current, total) => {
              setPreloadProgress(Math.round((current / total) * 100));
            }
          ).then((results) => {
            // Update photos with cached blob URLs
            setPhotos((prev) => {
              const updated = [...prev];
              results.forEach((result) => {
                if (result.success) {
                  const index = updated.findIndex((p) => p.key === result.key);
                  if (index !== -1) {
                    blobUrlRefs.current.set(result.key, result.url);
                    updated[index] = { 
                      ...updated[index], 
                      url: result.url, 
                      originalUrl: updated[index].originalUrl || updated[index].url,
                      cached: true 
                    };
                  }
                }
              });
              return updated;
            });
            setPreloadProgress(100);
            toast.success("All images cached! 🎉", { duration: 2000 });
          });
        }
      } catch (err) {
        setError("Event not found");
        console.error("Gallery fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    const fetchFreshData = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/public/gallery/${shareCode}`,
          { withCredentials: true }
        );

        if (data.success) {
          const newEventInfo = {
            eventName: data.event.eventName,
            photographer: data.event.photographer,
            photosCount: data.event.photosCount,
          };
          const newPhotos = data.images.map((img, i) => ({
            id: i + 1,
            key: img.key,
            url: img.url,
            size: img.size,
          }));

          setEventInfo(newEventInfo);
          await cachePhotos(shareCode, newPhotos, newEventInfo);
          
          // Update photos with cached blob URLs if available
          const photosWithBlobs = await Promise.all(
            newPhotos.map(async (photo) => {
              const originalUrl = photo.originalUrl || photo.url;
              const blobUrl = await getCachedImageUrl(photo.key);
              if (blobUrl) {
                blobUrlRefs.current.set(photo.key, blobUrl);
                return { ...photo, url: blobUrl, originalUrl, cached: true };
              }
              // Fetch and cache if not already cached
              const newBlobUrl = await fetchAndCacheImage(originalUrl, photo.key, shareCode);
              blobUrlRefs.current.set(photo.key, newBlobUrl);
              return { ...photo, url: newBlobUrl, originalUrl, cached: false };
            })
          );
          
          setPhotos(photosWithBlobs);
        }
      } catch (err) {
        console.log("Background refresh failed:", err);
      }
    };

    if (shareCode) fetchGallery();
  }, [shareCode, backendUrl]);

  /* ---------------- KEYBOARD NAVIGATION ---------------- */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (viewedIndex === null) return;

      switch (e.key) {
        case "ArrowLeft":
          goToPrev();
          break;
        case "ArrowRight":
          goToNext();
          break;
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
  }, [viewedIndex, photos, selectedPhotos]);

  const toggleSelectPhoto = (photo) => {
    setSelectedPhotos((prev) =>
      prev.some((p) => p.key === photo.key)
        ? prev.filter((p) => p.key !== photo.key)
        : [...prev, photo]
    );
  };

  const handleViewPhoto = (photo) => {
    const index = photos.findIndex((p) => p.key === photo.key);
    setViewedIndex(index);
  };

  const closePhotoView = () => {
    setViewedIndex(null);
  };

  const goToPrev = () => {
    if (viewedIndex > 0) setViewedIndex(viewedIndex - 1);
  };

  const goToNext = () => {
    if (viewedIndex < photos.length - 1) setViewedIndex(viewedIndex + 1);
  };

  const currentPhotos = photos.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  /* ---------------- PAYMENTS ---------------- */
  const handlePayment = async () => {
    if (!selectedPhotos.length) return toast.error("Select photos first");

    try {
      setIsPaying(true);
      setPaymentStatus("pending");

      const { data } = await axios.post(
        `${backendUrl}/api/payment/create-order`,
        {
          amount: totalAmount,
          photoKeys: selectedPhotos.map((p) => p.key),
          eventShareCode: shareCode,
          paymentMethod: selectedPaymentMethod,
        },
        { withCredentials: true }
      );

      if (data.success) {
        // Fixed UPI URLs
        let upiUrl;
        if (selectedPaymentMethod === "phonepe") {
          upiUrl = `phonepe://pay?pa=${data.payment.upiId}&pn=${
            data.payment.photographerName
          }&am=${totalAmount}&cu=INR&tn=Payment%20for%20${encodeURIComponent(
            data.payment.eventName
          )}%20photos`;
        } else if (selectedPaymentMethod === "gpay") {
          upiUrl = `tez://upi/pay?pa=${data.payment.upiId}&pn=${
            data.payment.photographerName
          }&am=${totalAmount}&cu=INR&tn=Payment%20for%20${encodeURIComponent(
            data.payment.eventName
          )}%20photos`;
        }

        window.location.href = upiUrl;
        pollPaymentStatus(data.payment.merchantTransactionId);
      }
    } catch (error) {
      setPaymentStatus("failed");
      toast.error("Payment failed to initiate");
    } finally {
      setIsPaying(false);
    }
  };

  const pollPaymentStatus = async (merchantTransactionId) => {
    const pollInterval = setInterval(async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/payment/status/${merchantTransactionId}`,
          { withCredentials: true }
        );

        if (data.success) {
          if (data.paymentStatus === "COMPLETED") {
            setPaymentStatus("success");
            setIsPaying(false);
            clearInterval(pollInterval);
            toast.success("Payment successful! Downloading photos...");

            data.downloadUrls.forEach((download, index) => {
              setTimeout(() => {
                const link = document.createElement("a");
                link.href = download.url;
                link.download = `photo_${index + 1}.jpg`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }, index * 500);
            });

            setSelectedPhotos([]);
          } else if (data.paymentStatus === "FAILED") {
            setPaymentStatus("failed");
            setIsPaying(false);
            clearInterval(pollInterval);
            toast.error("Payment failed");
            setTimeout(() => navigate(`/event/${shareCode}`), 2000);
          }
        }
      } catch (error) {
        // Continue polling
      }
    }, 3000);

    setTimeout(() => {
      clearInterval(pollInterval);
      if (paymentStatus === "pending") {
        setPaymentStatus("failed");
        setIsPaying(false);
        toast.error("Payment verification timeout");
      }
    }, 300000);
  };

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
    <div className="min-h-screen px-3 sm:px-6 py-6 bg-gray-50 dark:bg-gray-900 text-black dark:text-white">
      {/* CACHE STATUS - Top-right corner */}
      {cacheStatus === "checking" && (
        <div className="fixed top-20 right-4 bg-blue-500 text-white px-4 py-2 rounded-full text-sm z-50 animate-pulse shadow-lg">
          Checking cache...
        </div>
      )}
      {cacheStatus === "cached" && preloadProgress > 0 && preloadProgress < 100 && (
        <div className="fixed top-20 right-4 bg-blue-500 text-white px-4 py-2 rounded-full text-sm z-50 shadow-lg">
          Caching images... {preloadProgress}%
        </div>
      )}
      {cacheStatus === "cached" && (preloadProgress === 0 || preloadProgress === 100) && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm z-50 shadow-lg">
          {preloadProgress === 100 ? "All cached! ⚡" : "Cached! ⚡"}
        </div>
      )}

      {eventInfo && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="
          max-w-7xl mx-auto mb-6
          rounded-2xl
          p-4 sm:p-6
          shadow-lg
        "
        >
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-start lg:items-center justify-between">
            {/* EVENT INFO */}
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
                {eventInfo.eventName}
              </h1>
              <p className="text-sm sm:text-base opacity-90 mt-1">
                📸 {eventInfo.photographer}
                <span className="mx-2">•</span>
                🖼️ {eventInfo.photosCount} photos
              </p>
            </div>

            {/* CART + PAYMENT */}
            <div
              className="
              w-full lg:w-auto
              flex flex-col sm:flex-row
              gap-3 sm:gap-4
              bg-white/15 backdrop-blur
              rounded-xl
              p-3 sm:p-4
            "
            >
              {/* SELECTION SUMMARY */}
              <div className="text-center sm:text-left">
                <p className="text-sm opacity-90">Selected</p>
                <p className="text-xl font-bold">
                  {selectedPhotos.length} · ₹{totalAmount}
                </p>
              </div>

              {/* PAYMENT METHOD SELECTOR */}
              <div className="flex flex-col gap-3">
                <select
                  value={selectedPaymentMethod}
                  onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                  className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="phonepe">PhonePe</option>
                  <option value="gpay">Google Pay</option>
                </select>

                <button
                  disabled={isPaying || selectedPhotos.length === 0}
                  onClick={handlePayment}
                  className="px-6 py-3 rounded-lg font-semibold bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 text-white shadow-lg"
                >
                  {isPaying ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </span>
                  ) : (
                    `Pay ₹${totalAmount} via ${
                      selectedPaymentMethod === "phonepe" ? "PhonePe" : "GPay"
                    }`
                  )}
                </button>

                {paymentStatus === "pending" && (
                  <p className="text-sm text-yellow-600 dark:text-yellow-400 text-center">
                    Complete payment in your UPI app...
                  </p>
                )}

                {paymentStatus === "success" && (
                  <p className="text-sm text-green-600 dark:text-green-400 text-center">
                    Payment successful! Downloading photos...
                  </p>
                )}

                {paymentStatus === "failed" && (
                  <p className="text-sm text-red-600 dark:text-red-400 text-center">
                    Payment failed. Redirecting...
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* GALLERY GRID */}
      <div className="max-w-7xl mx-auto">
        {loading ? (
          <p className="text-center py-20">Loading...</p>
        ) : (
          <div
              className="
              
              grid grid-cols-2
              sm:grid-cols-3
              md:grid-cols-4
              lg:grid-cols-6
              xl:grid-cols-8
              gap-2 sm:gap-3
            "
          >
            {currentPhotos.map((photo) => (
              <PhotoCardWithPayment
                key={photo.key}
                photo={photo}
                selected={selectedPhotos.some((p) => p.key === photo.key)}
                onToggleSelect={() => toggleSelectPhoto(photo)}
                onView={handleViewPhoto}
              />
            ))}
          </div>
        )}
      </div>

      {/* PAGINATION */}
      {photos.length > ITEMS_PER_PAGE && (
        <div className="mt-10 flex justify-center">
          <Pagination
            currentPage={page}
            totalPages={Math.ceil(photos.length / ITEMS_PER_PAGE)}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* PHOTO VIEW MODAL */}
      {viewedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={closePhotoView}
        >
          <div
            className="relative flex items-center justify-center w-full max-w-7xl gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* PREVIOUS IMAGE THUMBNAIL (LG ONLY) */}
            {viewedIndex > 0 && (
              <div
                className="hidden lg:block shrink-0 cursor-pointer transform scale-75 opacity-60 hover:opacity-80 hover:scale-90 transition-all duration-300"
                onClick={goToPrev}
              >
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-2">
                  <img
                    src={photos[viewedIndex - 1].url}
                    alt="Previous"
                    className="w-80 h-72 object-cover rounded-lg"
                    draggable={false}
                  />
                </div>
              </div>
            )}

            {/* MAIN PHOTO CARD */}
            <div className="relative bg-white dark:bg-gray-800 border sm:border-4 border-black dark:border-gray-700 rounded-2xl shadow-2xl md:p-3 shrink-0 max-w-full max-h-full">
              {/* LEFT ARROW */}
              {viewedIndex > 0 && (
                <button
                  onClick={goToPrev}
                  className="
              absolute top-1/2 -left-12 h-8 w-8 -translate-y-1/2 
              max-sm:flex sm:flex md:hidden 
              rounded-full
              bg-black/70 text-white
              hover:bg-black hover:scale-110
              transition-all duration-300
              backdrop-blur-md shadow-xl
              items-center justify-center z-20
            "
                  aria-label="Previous image"
                >
                  ❮
                </button>
              )}

              {/* IMAGE */}
              <img
                src={photos[viewedIndex].url}
                alt=""
                className="w-full h-auto max-h-[60vh] sm:min-h-[70vh]  min-w-[80vh] sm:max-w-[80vh] object-contain rounded-xl"
                draggable={false}
              />

              {/* RIGHT ARROW */}
              {viewedIndex < photos.length - 1 && (
                <button
                  onClick={goToNext}
                  className="
              absolute -right-12 top-1/2 -translate-y-1/2
            md:hidden
              w-8 h-8 rounded-full
              bg-black/70 text-white
              hover:bg-black hover:scale-110
              transition-all duration-300
              backdrop-blur-md shadow-xl
              items-center justify-center z-20
            "
                  aria-label="Next image"
                >
                  ❯
                </button>
              )}

              {/* CLOSE BUTTON */}
              <button
                onClick={closePhotoView}
                className="absolute top-0 right-0 w-12 h-12 max-sm:w-8 bg-black/90 hover:bg-black text-white rounded-2xl text-xl font-bold shadow-2xl transition-all duration-200 z-30 flex items-center justify-center"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* NEXT IMAGE THUMBNAIL (LG ONLY) */}
            {viewedIndex < photos.length - 1 && (
              <div
                className="hidden lg:block shrink-0 cursor-pointer transform scale-75 opacity-60 hover:opacity-80 hover:scale-90 transition-all duration-300"
                onClick={goToNext}
              >
                <div className="bg-white w-80 h-72 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-2">
                  <img
                    src={photos[viewedIndex + 1].url}
                    alt="Next"
                    className="object-cover rounded-lg"
                    draggable={false}
                  />
                </div>
              </div>
            )}

            {/* SELECT / DESELECT BUTTON */}
            <button
              onClick={() => toggleSelectPhoto(photos[viewedIndex])}
              className={`absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 sm:py-3 rounded-xl font-semibold shadow-lg transition text-sm sm:text-base z-10 ${
                selectedPhotos.some((p) => p.key === photos[viewedIndex].key)
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-green-500 hover:bg-green-600 text-white"
              }`}
            >
              {selectedPhotos.some((p) => p.key === photos[viewedIndex].key)
                ? "Deselect"
                : "Select"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
