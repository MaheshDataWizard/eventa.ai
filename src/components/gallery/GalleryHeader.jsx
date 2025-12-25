import React from "react";
import { motion } from "motion/react";

const GalleryHeader = ({
  eventInfo,
  selectedPhotos,
  totalAmount,
  selectedPaymentMethod,
  setSelectedPaymentMethod,
  isPaying,
  paymentStatus,
  handlePayment,
}) => {
  if (!eventInfo) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto mb-6 rounded-2xl p-4 sm:p-6 shadow-lg"
    >
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-start lg:items-center justify-between">
        {/* EVENT INFO */}
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
            {eventInfo.eventName}
          </h1>
          <p className="text-sm sm:text-base opacity-90 mt-1">
            📸 {eventInfo.photographer}
            <span className="mx-2">•</span>
            🖼️ {eventInfo.photosCount} photos
          </p>
        </div>

        {/* CART + PAYMENT */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 sm:gap-4 bg-white dark:bg-gray-800/50 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-700 shadow-md"
        >
          {/* SELECTION SUMMARY */}
          <div className="text-center sm:text-left shrink-0">
            <p className="text-xs sm:text-sm opacity-70 dark:opacity-80">
              Selected
            </p>
            <p className="text-lg sm:text-xl font-bold">
              {selectedPhotos.length} · ₹{totalAmount}
            </p>
          </div>

          {/* PAYMENT METHOD SELECTOR */}
          <div className="flex flex-col gap-2 sm:gap-3 min-w-0 flex-1">
            <select
              value={selectedPaymentMethod}
              onChange={(e) => setSelectedPaymentMethod(e.target.value)}
              className="px-3 py-2.5 sm:px-4 sm:py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base cursor-pointer touch-manipulation"
            >
              <option value="phonepe">PhonePe</option>
              <option value="gpay">Google Pay</option>
            </select>

            <button
              disabled={isPaying || selectedPhotos.length === 0}
              onClick={handlePayment}
              className="px-4 py-3 sm:px-6 sm:py-3 rounded-lg font-semibold bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 text-white shadow-lg active:scale-95 touch-manipulation text-sm sm:text-base"
            >
              {isPaying ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </span>
              ) : (
                `Pay ₹${totalAmount} via ${
                  selectedPaymentMethod === "phonepe" ? "PhonePe" : "GPay"
                }`
              )}
            </button>

            {paymentStatus === "pending" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs sm:text-sm text-yellow-600 dark:text-yellow-400 text-center"
              >
                Complete payment in your UPI app...
              </motion.p>
            )}

            {paymentStatus === "success" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs sm:text-sm text-green-600 dark:text-green-400 text-center"
              >
                Payment successful! Downloading photos...
              </motion.p>
            )}

            {paymentStatus === "failed" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs sm:text-sm text-red-600 dark:text-red-400 text-center"
              >
                Payment failed. Redirecting...
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default GalleryHeader;

