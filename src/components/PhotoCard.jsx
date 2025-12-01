import { useState } from "react";

const PhotoCard = ({ photo }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl overflow-hidden shadow-md bg-white">
      {/* Thumbnail */}
      <div
        className="relative cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <img
          src={photo.url}
          alt={photo.title}
          className="w-full h-56 object-cover hover:scale-105 transition-transform"
        />
      </div>

      {/* Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{photo.title}</h3>
        <p className="text-gray-500 text-sm mt-1">{photo.description}</p>

        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-green-600">
            ₹{photo.price}
          </span>

          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition">
            Buy Now
          </button>
        </div>
      </div>

      {/* Preview Modal */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 flex justify-center items-center z-[999]"
          onClick={() => setOpen(false)}
        >
          <img
            src={photo.url}
            alt={photo.title}
            className="max-w-[90%] max-h-[90%] rounded-lg shadow-lg"
          />
        </div>
      )}
    </div>
  );
};

export default PhotoCard;
