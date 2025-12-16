// Gallery.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import PhotoCardWithPayment from "../components/PhotoCardWithPayment.jsx";
import Pagination from "../components/Pagination.jsx";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const ITEMS_PER_PAGE = 12;

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [eventInfo, setEventInfo] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { shareCode } = useParams();
  const { backendUrl } = useAppContext();
  const navigate = useNavigate();

  // ✅ NEW: local cart for this gallery
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [isPaying, setIsPaying] = useState(false);
  const [isGooglePayPending, setIsGooglePayPending] = useState(false);

  const PHOTO_PRICE = 10; // ₹10 per photo (example)
  const totalAmount = selectedPhotos.length * PHOTO_PRICE;

  useEffect(() => {
    const fetchPublicGallery = async () => {
      console.log("ShareCode from params:", shareCode); // ✅ Debug
      if (!shareCode) return;

      try {
        setLoading(true);
        setError(null);

        const { data } = await axios.get(
          `${backendUrl}/api/public/gallery/${shareCode}`,
          { withCredentials: true }
        );

        if (data.success) {
          setEventInfo({
            eventName: data.event.eventName,
            photographer: data.event.photographer,
            photosCount: data.event.photosCount,
          });

          const formatted = data.images.map((img, i) => ({
            id: i + 1,
            title: img.key.split("/").pop(),
            url: img.url,
            size: img.size,
            key: img.key,
            eventId: shareCode,
          }));

          setPhotos(formatted);
          console.log("Photos loaded:", formatted.length); // ✅ Debug
        } else {
          setError(data.message);
        }
      } catch (err) {
        console.error(err);
        setError("Backend connection failed");
      } finally {
        setLoading(false);
      }
    };

    fetchPublicGallery();
  }, [shareCode]);

  const totalPages = Math.ceil(photos.length / ITEMS_PER_PAGE);
  const currentPhotos = photos.slice(
    (page - 1) * ITEMS_PER_PAGE,
    (page - 1) * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  // ✅ Toggle photo selection
  const toggleSelectPhoto = (photo) => {
    setSelectedPhotos((prev) => {
      const exists = prev.find((p) => p.key === photo.key);
      if (exists) {
        return prev.filter((p) => p.key !== photo.key);
      }
      return [...prev, photo];
    });
  };

  // ✅ Start PhonePe order
  const handlePayWithPhonePe = async () => {
    if (selectedPhotos.length === 0) {
      toast.error("Please select at least one photo");
      return;
    }

    try {
      setIsPaying(true);

      const photoKeys = selectedPhotos.map((p) => p.key);

      const { data } = await axios.post(
        `${backendUrl}/api/payment/create-order`,
        {
          amount: totalAmount,
          photoKeys,
          eventShareCode: shareCode,
        },
        { withCredentials: true }
      );

      if (data.success && data.paymentUrl) {
        sessionStorage.setItem("selectedPhotoKeys", JSON.stringify(photoKeys));
        window.location.href = data.paymentUrl;
      } else {
        toast.error("Failed to create payment order");
      }
    } catch (err) {
      console.error(err);
      toast.error("Payment failed to start. Please try again.");
    } finally {
      setIsPaying(false);
    }
  };

  // ✅ Start Google Pay (UPI)
  const handlePayWithGooglePay = () => {
    if (selectedPhotos.length === 0) {
      toast.error("Please select at least one photo");
      return;
    }

    const photoKeys = selectedPhotos.map((p) => p.key);

    // Assume merchant UPI ID - in real app, fetch from backend
    const merchantUPI = "merchant@upi"; // Replace with actual UPI ID
    const merchantName = "Event Photographer";
    const transactionNote = `Payment for ${selectedPhotos.length} photos from ${eventInfo?.eventName || 'Event'}`;

    // Google Pay UPI URL
    const upiUrl = `tez://upi/pay?pa=${merchantUPI}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;

    sessionStorage.setItem("selectedPhotoKeys", JSON.stringify(photoKeys));
    window.location.href = upiUrl;

    // Set pending for manual completion
    setIsGooglePayPending(true);
  };

  // ✅ Handle Google Pay completion
  const handleGooglePayDone = () => {
    navigate("/payment/success");
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-red-500">{error}</h1>
          <p>Check if the event share code is valid.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      {eventInfo && (
        <div className="mb-6 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white">
          <h1 className="text-3xl font-bold">{eventInfo.eventName}</h1>
          <p>by {eventInfo.photographer}</p>
          <p>{eventInfo.photosCount} photos</p>
        </div>
      )}

      {/* ✅ Cart summary for this gallery */}
      <div className="mb-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Event Gallery</h2>

        <div className="flex items-center gap-3">
          <p className="text-sm">
            Selected:{" "}
            <span className="font-semibold">{selectedPhotos.length}</span>
          </p>
          <p className="text-sm">
            Amount: <span className="font-semibold">₹{totalAmount}</span>
          </p>
          <div className="flex gap-2">
            {isGooglePayPending ? (
              <div className="flex flex-col items-center gap-2">
                <p className="text-sm text-green-600">Complete payment in Google Pay app</p>
                <button
                  onClick={handleGooglePayDone}
                  className="px-3 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white text-xs font-semibold"
                >
                  Payment Done, Get Downloads
                </button>
              </div>
            ) : (
              <>
                <button
                  disabled={selectedPhotos.length === 0 || isPaying}
                  onClick={handlePayWithPhonePe}
                  className={`px-3 py-2 rounded-full text-white text-xs font-semibold ${
                    selectedPhotos.length === 0 || isPaying
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-500 hover:bg-blue-600"
                  }`}
                >
                  {isPaying ? "Redirecting..." : "Pay with PhonePe"}
                </button>
                <button
                  disabled={selectedPhotos.length === 0}
                  onClick={handlePayWithGooglePay}
                  className={`px-3 py-2 rounded-full text-white text-xs font-semibold ${
                    selectedPhotos.length === 0
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  Pay with Google Pay
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : photos.length === 0 ? (
        <p className="text-center text-gray-500">No photos found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {currentPhotos.map((photo) => (
            <PhotoCardWithPayment
              key={photo.id}
              photo={photo}
              eventShareCode={shareCode}
              selected={!!selectedPhotos.find((p) => p.key === photo.key)}
              onToggleSelect={() => toggleSelectPhoto(photo)}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};

export default Gallery;
