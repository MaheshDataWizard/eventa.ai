// components/PhotoCardWithPayment.jsx
import React, { useState } from "react";
import PhotoCard from "../components/PhotoCard";
import PaymentForm from "../pages/dashboard/PaymentForm";
import { downloadFileFromUrl } from "./downloadFile";
import { useAppContext } from "../context/AppContext";

const PhotoCardWithPayment = ({ photo }) => {
  const { cartItem, setCartItem, setShowPayment, showPayment } = useAppContext(); // ✅ FIX 1: Removed undefined setCartCount
  
  const handlePhotoClick = (id) => {
    // ✅ FIX 2: Proper array push (not object replacement)
    if (!cartItem.some(item => item.id === id)) {
      setCartItem([...cartItem, photo]); // Add photo to cart array
    }
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    downloadFileFromUrl(photo.url, `${photo.title || "event-photo"}.jpg`);
  };

  const handleClosePayment = () => {
    setShowPayment(false);
  };

  // ✅ FIX 3: Proper body scroll lock
  React.useEffect(() => {
    if (showPayment) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    
    // ✅ FIX 4: Cleanup on unmount
    return () => {
      document.body.style.overflow = "";
    };
  }, [showPayment]);

  return (
    <>
      {/* ✅ PhotoCard - passes ID correctly */}
      <PhotoCard photo={photo} onClick={handlePhotoClick} />

      {/* FULL SCREEN PAYMENT MODAL */}
      {showPayment && (
        <div
          className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={handleClosePayment}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClosePayment}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white text-xl p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              ✕
            </button>

            <PaymentForm amount={10} onSuccess={handlePaymentSuccess} />
          </div>
        </div>
      )}
    </>
  );
};

export default PhotoCardWithPayment;
