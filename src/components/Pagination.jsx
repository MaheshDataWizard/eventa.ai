import React from "react";


const Pagination = ({ currentPage, totalPages, onPageChange }) => {
return (
<div className="flex justify-center gap-3 mt-5">
<button
onClick={() => onPageChange(currentPage - 1)}
disabled={currentPage === 1}
className="px-4 py-2 bg-gray-800 text-white rounded-lg disabled:bg-gray-500"
>
Prev
</button>


<span className="text-white font-medium">
Page {currentPage} of {totalPages}
</span>


<button
onClick={() => onPageChange(currentPage + 1)}
disabled={currentPage === totalPages}
className="px-4 py-2 bg-gray-800 text-white rounded-lg disabled:bg-gray-500"
>
Next
</button>
</div>
);
};


export default Pagination;

