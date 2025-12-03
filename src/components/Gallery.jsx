import React, { useEffect, useState } from "react";
import PhotoCardWithPayment from "../utils/PhotoCardWithPayment.jsx";
import Pagination from "../components/Pagination";

const ITEMS_PER_PAGE = 12;

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        // ✅ FIXED: Added bucket param
        const res = await fetch("http://localhost:5000/api/images?bucket=app-images-bucket");
        const data = await res.json();

        if (data.success) {
          const formatted = data.images.map((img, index) => ({
            id: index + 1,
            title: img.key.split('/').pop() || img.key, // Better filename
            url: img.url, // Full URL
            size: img.size,
            key: img.key
          }));

          setPhotos(formatted);
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch images:", error);
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  const totalPages = Math.ceil(photos.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const currentPhotos = photos.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-white dark:bg-black dark:text-white p-6">
      <h1 className="text-center text-3xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
        Event Gallery
      </h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-xl">Loading images from Cloudflare R2...</p>
        </div>
      ) : photos.length === 0 ? (
        <p className="text-center text-xl">No images found in bucket.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {currentPhotos.map((photo) => (
            <PhotoCardWithPayment key={photo.id} photo={photo} />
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
