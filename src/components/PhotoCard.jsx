import React from "react";

const PhotoCard = ({ photo, onClick }) => {
  return (
    <div
      className="rounded-xl overflow-hidden shadow hover:scale-[1.02] transition cursor-pointer"
      onClick={onClick}
    >
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full h-52 object-cover"
      />
      <div className="p-2 text-center text-sm font-medium">{photo.title}</div>
    </div>
  );
};

export default PhotoCard;