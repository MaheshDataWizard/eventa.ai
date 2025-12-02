// components/PhotoCardWithPayment.jsx
import React, { useState } from "react";
import PhotoCard from "../components/PhotoCard";
import PaymentForm from "../pages/dashboard/PaymentForm";
import { downloadFileFromUrl } from "./downloadFile";

const PhotoCardWithPayment = ({ photo }) => {
  const [showPayment, setShowPayment] = useState(false);

  const handlePhotoClick = () => {
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    downloadFileFromUrl(photo.url, `${photo.title || "event-photo"}.jpg`);
  };

  const handleClosePayment = () => {
    setShowPayment(false);
  };

  // Prevent body scroll when modal is open
  React.useEffect(() => {
    if (showPayment) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showPayment]);

  return (
    <>
      <PhotoCard photo={photo} onClick={handlePhotoClick} />
      
      {/* FULL SCREEN CENTERED PAYMENT POPUP */}
      {showPayment && (
        <div 
          className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={handleClosePayment} // Click outside to close
        >
          <div 
            className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={handleClosePayment}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white text-xl p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              ✕
            </button>

            {/* PAYMENT FORM */}
            <PaymentForm 
              amount={10} 
              onSuccess={handlePaymentSuccess} 
            />
          </div>
        </div>
      )}
    </>
  );
};

export default PhotoCardWithPayment;
