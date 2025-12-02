import React, { useState } from "react";
import { photos } from "../assets/data/photo.js";
import PhotoCardWithPayment from "../utils/PhotoCardWithPayment.jsx";
import Pagination from "../components/Pagination";

const ITEMS_PER_PAGE = 12;

const Gallery = () => {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(photos.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const currentPhotos = photos.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-white dark:bg-black dark:text-white p-6">
      <h1 className="text-center text-white text-3xl font-bold mb-6">
        Event Gallery
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {currentPhotos.map((photo) => (
          // CHANGED: Use PhotoCardWithPayment instead of PhotoCard
          <PhotoCardWithPayment key={photo.id} photo={photo} />
        ))}
      </div>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
};

export default Gallery;
