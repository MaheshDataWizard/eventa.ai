
// --- Main Gallery Component ---
const PhotoGallery = () => {
  const itemsPerPage = 12;
  const totalPages = Math.ceil(photos.length / itemsPerPage);
  const [page, setPage] = useState(1);

  const startIndex = (page - 1) * itemsPerPage;
  const displayedPhotos = photos.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white">
      <h1 className="text-2xl font-bold mb-6 text-center">Photo Gallery</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {displayedPhotos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} />
        ))}
      </div>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={(num) => setPage(num)}
      />
    </div>
  );
};

export default PhotoGallery;
