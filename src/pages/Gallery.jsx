import React, { useEffect, useState } from "react";
import PhotoCardWithPayment from "../components/PhotoCardWithPayment.jsx";
import Pagination from "../components/Pagination.jsx";

const ITEMS_PER_PAGE = 12;

const Gallery = ({ shareCode }) => {  // ✅ Pass shareCode from route params
  const [photos, setPhotos] = useState([]);
  const [eventInfo, setEventInfo] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPublicGallery = async () => {
      if (!shareCode) return;
      
      try {
        setLoading(true);
        setError(null);
        
        // ✅ NEW: Public gallery API (no login required!)
        const res = await fetch(
          `http://localhost:5000/api/public/gallery/${shareCode}`,
          { credentials: 'include' }  // For cookies if needed
        );
        
        const data = await res.json();
        console.log("Gallery data:", data);
        
        if (data.success) {
          // ✅ Event info
          setEventInfo({
            eventName: data.event.name || data.event.eventName,
            photographer: data.event.photographer,
            photosCount: data.photosCount || data.event.photosCount
          });
          
          // ✅ Format photos
          const formatted = data.images.map((img, index) => ({
            id: index + 1,
            title: img.key.split('/').pop() || `Photo ${index + 1}`,
            url: img.url,
            size: img.size,
            key: img.key,  // For payment + download
            eventId: shareCode  // For payment context
          }));

          setPhotos(formatted);
        } else {
          setError(data.message || "Failed to load gallery");
        }
      } catch (error) {
        console.error("Gallery fetch error:", error);
        setError("Failed to connect to backend");
      } finally {
        setLoading(false);
      }
    };

    fetchPublicGallery();
  }, [shareCode]);

  const totalPages = Math.ceil(photos.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const currentPhotos = photos.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  if (error) {
    return (
      <div className="min-h-screen bg-white dark:bg-black p-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-500 mb-4">{error}</h1>
          <p>Event not found or private. Check the share code.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black dark:text-white p-6">
      {/* ✅ Event Header */}
      {eventInfo && (
        <div className="mb-8 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white">
          <h1 className="text-3xl font-bold mb-2">{eventInfo.eventName}</h1>
          <p className="text-lg opacity-90">by {eventInfo.photographer}</p>
          <p className="text-sm opacity-75 mt-1">
            {eventInfo.photosCount} photos available
          </p>
        </div>
      )}

      {/* Gallery Title */}
      <h2 className="text-center text-2xl font-bold mb-6">
        Event Gallery
      </h2>

      {/* Loading */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-xl">Loading photos from Cloudflare R2...</p>
        </div>
      ) : photos.length === 0 ? (
        <p className="text-center text-xl text-gray-500">No photos in this gallery.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {currentPhotos.map((photo) => (
            <PhotoCardWithPayment 
              key={photo.id} 
              photo={photo} 
              eventShareCode={shareCode}  // ✅ Pass for payment
            />
          ))}
        </div>
      )}

      {/* Pagination */}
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
