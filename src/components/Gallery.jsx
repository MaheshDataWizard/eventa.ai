import React, { useState } from "react";
import { photos } from "../assets/data/photo.js";
import PhotoCard from "../components/PhotoCard";
import Pagination from "../components/Pagination";
import { motion } from "motion/react";

const ITEMS_PER_PAGE = 12;


const Gallery = () => {
const [page, setPage] = useState(1);


const totalPages = Math.ceil(photos.length / ITEMS_PER_PAGE);
const startIndex = (page - 1) * ITEMS_PER_PAGE;
const currentPhotos = photos.slice(startIndex, startIndex + ITEMS_PER_PAGE);


return ( 
     <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-lste-50 dark:bg-gray-900 pt-10 sm:pt-10 px-4 py-20 sm:px-12 lg:px-24 xl:px-40"
    >
<h1 className="text-center text-white text-3xl font-bold mb-6">
Event Gallery
</h1>


<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
{currentPhotos.map((photo) => (
<PhotoCard key={photo.id} photo={photo} onClick={() => {}} />
))}
</div>


<Pagination
currentPage={page}
totalPages={totalPages}
onPageChange={setPage}
/>
</motion.div>
);
};


export default Gallery;
