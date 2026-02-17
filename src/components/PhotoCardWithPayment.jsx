import { useState } from "react";

const PhotoCardWithPayment = ({ photo, selected, onToggleSelect, onView, onDelete, onShare }) => {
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
    <>
      <div
        className={`mb-8 relative border rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-[1.03] active:scale-[1.01] 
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
          <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${selected ? 'bg-white shadow-sm' : 'bg-gray-400 dark:bg-gray-500'}`} />
          <span className="whitespace-nowrap font-medium">{selected ? "✓ Selected" : "Select"}</span>
        </button>

        {/* Share Button Top Left */}
        {onShare && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onShare(photo);
            }}
            title="Share photo"
            className="absolute top-2 left-2 bg-white/90 dark:bg-gray-800/90 rounded-full p-1 shadow-sm border border-gray-200/50 dark:border-gray-700/50 text-blue-600 hover:bg-blue-50 transition-colors z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        )}

        {/* Delete button for owners/logged-in users */}
        {onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(photo);
            }}
            title="Delete photo"
            className="absolute top-2 right-2 bg-white/90 dark:bg-gray-800/90 rounded-full p-1 shadow-sm border border-gray-200/50 dark:border-gray-700/50 text-red-600 hover:bg-red-50 transition-colors z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3" />
            </svg>
          </button>
        )}

      </div>
    </>
  );
};

export default PhotoCardWithPayment;