// Gallery.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import PhotoCardWithPayment from "../components/PhotoCardWithPayment.jsx";
import Pagination from "../components/Pagination.jsx";
import { useParams } from "react-router-dom";

const ITEMS_PER_PAGE = 12;

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [eventInfo, setEventInfo] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { shareCode } = useParams();

  // ✅ NEW: local cart for this gallery
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [isPaying, setIsPaying] = useState(false);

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
          `http://localhost:5000/api/public/gallery/${shareCode}`,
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
            // ✅ Proxy fix for R2 CORS (from previous fix)
            url: `http://localhost:5000/api/images/proxy/${img.key}`,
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

  // ✅ Start PhonePe order - FIXED VERSION
  const handlePayNow = async () => {
    if (selectedPhotos.length === 0) return;

    try {
      setIsPaying(true);

      const photoKeys = selectedPhotos.map((p) => p.key);

      const { data } = await axios.post(
        "http://localhost:5000/api/payment/create-order",
        {
          amount: totalAmount,
          photoKeys,
          eventShareCode: shareCode,
        },
        { withCredentials: true }
      );

      if (data.success && data.paymentUrl) {
        // ✅ ADD THESE 2 LINES:
        sessionStorage.setItem("selectedPhotoKeys", JSON.stringify(photoKeys));
        window.location.href = data.paymentUrl;
      } else {
        alert("Failed to create payment order");
      }
    } catch (err) {
      console.error(err);
      alert("Payment failed to start");
    } finally {
      setIsPaying(false);
    }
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
          <button
            disabled={selectedPhotos.length === 0 || isPaying}
            onClick={handlePayNow}
            className={`px-4 py-2 rounded-full text-white text-sm ${
              selectedPhotos.length === 0 || isPaying
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-primary hover:opacity-90"
            }`}
          >
            {isPaying ? "Redirecting..." : "Pay & Download"}
          </button>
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
