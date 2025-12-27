import { useState, useEffect } from "react";

const PhotoCardWithPayment = ({ photo, selected, onToggleSelect, onView }) => {
  const [imgError, setImgError] = useState(false);
  const [imgSrc, setImgSrc] = useState(photo.url);
  const [showInstructions, setShowInstructions] = useState(true);

  // Hide instructions after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInstructions(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  // Handle image loading errors - fallback to original server URL if blob fails
  const handleImageError = () => {
    if (!imgError && photo.originalUrl) {
      setImgError(true);
      setImgSrc(photo.originalUrl);
    }
  };

  return (
    <>
      <div
        className={`relative border rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-[1.03] active:scale-[1.01] 
                    ${selected 
                      ? "ring-4 ring-primary/50 bg-primary/5 shadow-2xl border-primary/30" 
                      : "hover:border-primary/40 hover:border-2 hover:shadow-primary/10"
                    }
                    sm:hover:scale-[1.04] lg:hover:scale-[1.05]`}
        onClick={onToggleSelect}
      >
        {/* Full responsive card image */}
        <img
          src={imgSrc}
          alt={photo.title || "Event photo"}
          className="w-full h-44 sm:h-48 md:h-52 lg:h-56 object-cover cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
          onError={handleImageError}
          loading="lazy"
          onClick={(e) => {
            e.stopPropagation();
            onView(photo);
          }}
        />

        {/* STYLED SELECTION BADGE BUTTON - Bottom Center */}
        {/* ✅ CLEAN BADGE BUTTON - No animations, compact */}
<button
  onClick={(e) => {
    e.stopPropagation();
    onToggleSelect();
  }}
  className={`absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1
             bg-white/90 dark:bg-gray-800/90 backdrop-blur-md text-gray-800 dark:text-gray-200 
             text-[10px] sm:text-[11px] font-semibold px-3 sm:px-3.5 py-1.5 rounded-full 
             shadow-lg border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl 
             hover:scale-[1.05] active:scale-[0.98] transition-all duration-200 z-10
             ${selected 
               ? 'bg-green-500/90 text-white border-green-400/50 shadow-green-500/20 hover:bg-green-500 hover:shadow-green-500/30' 
               : 'hover:bg-primary/10 hover:border-primary/30'
             }`}
  title={selected ? "Deselect photo" : "Select photo"}
>
  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${selected ? 'bg-white shadow-sm' : 'bg-gray-400 dark:bg-gray-500'}`} />
  <span className="whitespace-nowrap font-medium">{selected ? "✓ Selected" : "Select"}</span>
</button>

      </div>

      {/* ✅ YOUR EXACT INSTRUCTIONS STYLING */}
      {showInstructions && (
        <div className="mt-3 p-3 bg-gradient-to-r from-red-50/80 to-orange-50/80 dark:from-red-900/30 dark:to-orange-900/30 border border-red-200/50 dark:border-red-800/50 rounded-xl backdrop-blur-sm text-center">
          <p className="text-[11px] font-medium text-red-700 dark:text-red-300 leading-tight mb-1">
            💡 Select photos → Pay ₹10 each → Download instantly!
          </p>
          <p className="text-[10px] text-red-600 dark:text-red-400 font-medium animate-pulse">
            Click photo to select/deselect
          </p>
        </div>
      )}
    </>
  );
};

export default PhotoCardWithPayment;