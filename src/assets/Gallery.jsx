import PhotoCard from "../components/PhotoCard.jsx";
import { dummyPhotos } from "../assets/dummyPhotos.js";

export default function Gallery() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {dummyPhotos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  );
}
