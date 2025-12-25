import { useState, useEffect } from "react";

export const usePhotoViewer = (photos) => {
  const [viewedIndex, setViewedIndex] = useState(null);
  const [showSwipeHint, setShowSwipeHint] = useState(true);

  const handleViewPhoto = (photo) => {
    const index = photos.findIndex((p) => p.key === photo.key);
    setViewedIndex(index);
    setShowSwipeHint(true);
  };

  const closePhotoView = () => {
    setViewedIndex(null);
    setShowSwipeHint(false);
  };

  const goToPrev = () => {
    if (viewedIndex > 0) setViewedIndex(viewedIndex - 1);
  };

  const goToNext = () => {
    if (viewedIndex < photos.length - 1) setViewedIndex(viewedIndex + 1);
  };

  // Hide swipe hint after 10 seconds
  useEffect(() => {
    if (viewedIndex !== null && showSwipeHint) {
      const timer = setTimeout(() => {
        setShowSwipeHint(false);
      }, 10000);

      return () => clearTimeout(timer);
    }
  }, [viewedIndex, showSwipeHint]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (viewedIndex !== null) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [viewedIndex]);

  return {
    viewedIndex,
    showSwipeHint,
    handleViewPhoto,
    closePhotoView,
    goToPrev,
    goToNext,
    setViewedIndex,
  };
};

