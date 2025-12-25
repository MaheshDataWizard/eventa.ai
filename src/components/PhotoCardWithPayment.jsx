import { useState } from "react";

const PhotoCardWithPayment = ({ photo, selected, onToggleSelect, onView }) => {
  const [imgError, setImgError] = useState(false);
  const [imgSrc, setImgSrc] = useState(photo.url);

  // Handle image loading errors - fallback to original server URL if blob fails
  const handleImageError = () => {
    if (!imgError && photo.originalUrl) {
      setImgError(true);
      setImgSrc(photo.originalUrl);
    }
  };

  return (
    <div
      className={`relative border rounded-lg overflow-hidden cursor-pointer ${
        selected ? "ring-2 ring-primary" : ""
      }`}
      onClick={onToggleSelect}
    >
      <img
        src={imgSrc}
        alt={photo.title || "Event photo"}
        className="w-full h-40 object-cover cursor-zoom-in"
        onError={handleImageError}
        loading="lazy"
        onClick={(e) => {
          e.stopPropagation();
          onView(photo);
        }}
      />
      <div className="p-2 flex items-center justify-between text-xs">
        <p className="truncate">{photo.title || ""}</p>
        <span className="px-2 py-1 rounded-full bg-black text-white text-[10px]">
          ₹10
        </span>
      </div>
      {selected && (
        <span className="absolute top-1 right-1 bg-primary text-white text-[10px] px-2 py-1 rounded-full">
          Selected
        </span>
      )}
    </div>
  );
};

export default PhotoCardWithPayment;
