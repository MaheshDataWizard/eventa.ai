import { motion } from "framer-motion"; // <-- make sure this is imported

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
        {displayedPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: index * 5, // smooth stagger
            }}
            viewport={{ once: true }}
            className="hover:scale-105 duration-500 transition-all cursor-pointer"
          >
            <PhotoCard photo={photo} />
          </motion.div>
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
