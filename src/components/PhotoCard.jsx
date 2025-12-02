// components/PhotoCard.jsx (ALWAYS VISIBLE BUTTON)
import React from "react";
import assets from "../assets/assets";

const PhotoCard = ({ photo, onClick }) => {
  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
      {/* PHOTO IMAGE */}
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300"
      />
      
      {/* DOWNLOAD ICON - TOP RIGHT CORNER - ALWAYS VISIBLE */}
      <button
        onClick={onClick}
        className="absolute top-3 right-3 bg-white/90 dark:bg-black/70 backdrop-blur-sm 
                   p-2 rounded-full shadow-lg hover:shadow-xl 
                    hover:scale-110 active:scale-95
                   transition-all duration-200"
        title="Download Photo (₹199)"
      >
        <img src={assets.arrow_icon} className="rotate-90 w-5 h-5" alt="Download" />
      </button>

      {/* PHOTO TITLE */}
      <div className="p-3 text-center text-sm font-medium bg-gradient-to-t from-black/20 to-transparent text-white truncate">
        {photo.title}
      </div>
    </div>
  );
};

export default PhotoCard;
