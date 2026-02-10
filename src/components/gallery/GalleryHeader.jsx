import { motion } from "motion/react";
import { useNavigate } from "react-router-dom"; // Add this import

const GalleryHeader = ({
  eventInfo,
  selectedPhotos,
  totalAmount,
  selectedPaymentMethod,
  setSelectedPaymentMethod,
  isPaying,
  paymentStatus,
  handlePayment,
  user,
  onDeleteSelected,
  onShare
}) => {
  const navigate = useNavigate();

  if (!eventInfo) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto mb-6 rounded-2xl p-4 sm:p-6 shadow-lg"
    >
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-start lg:items-center justify-between">
        {/* EVENT INFO */}
        <div className="flex flex-col gap-2">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
            {eventInfo.eventName}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base opacity-90">
            <span>📸 {eventInfo.photographer}</span>
            <span className="mx-2">•</span>
            <span>🖼️ {eventInfo.photosCount} photos</span>
            {/* ✅ Public Status Badge */}
            {eventInfo.isPublic !== undefined && (
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${eventInfo.isPublic
                ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200'
                : 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200'
                }`}>
                {eventInfo.isPublic ? 'Public' : 'Private (Owner)'}
              </span>
            )}
          </div>
        </div>

        {/* DASHBOARD BUTTON - Only for logged-in users */}
        {user && (
          <div className="flex items-center gap-3">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg font-semibold bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 shadow-sm transition-all duration-200 text-sm sm:text-base whitespace-nowrap"
            >
              Go to Dashboard
            </motion.button>

            {selectedPhotos.length > 0 && onShare && (
              <button
                onClick={onShare}
                className="px-3 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors text-sm flex items-center gap-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
            )}

            {selectedPhotos.length > 0 && onDeleteSelected && (
              <button
                onClick={onDeleteSelected}
                className="px-3 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors text-sm"
              >
                Delete Selected ({selectedPhotos.length})
              </button>
            )}
          </div>
        )}

        {!user && (

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="w-full lg:w-auto flex items-stretch gap-2 lg:gap-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-3 lg:p-4 shadow-xl border border-gray-200/50 dark:border-gray-700/50"
          >
            {/* ✅ Compact Selection - Smaller text */}
            <div className="flex flex-col justify-center items-center lg:items-start gap-1 flex-shrink-0 px-3 lg:px-4 min-w-[90px]">
              <p className="text-xs opacity-80 font-medium uppercase tracking-wide">
                Selected
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl lg:text-2xl font-black text-primary">
                  {selectedPhotos.length}
                </span>
                <span className="text-sm lg:text-base font-bold text-gray-900 dark:text-white">
                  ₹{totalAmount}
                </span>
              </div>
            </div>

            {/* ✅ Horizontal Payment Controls */}
            <div className="flex items-stretch gap-2 flex-1 min-w-0">
              {/* Payment Method - Compact dropdown */}
              <div className="flex-1 min-w-[120px]">
                <select
                  value={selectedPaymentMethod}
                  onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                  className="w-full h-full px-3 lg:px-4 py-2 rounded-xl border border-gray-200/70 dark:border-gray-600/70 bg-white/90 dark:bg-gray-700/70 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/40 focus:border-primary text-xs lg:text-sm font-semibold cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  <option value="phonepe">📱 PhonePe</option>
                  <option value="gpay">💳 GPay</option>
                  <option value="paytm">💰 Paytm</option>
                </select>
              </div>

              {/* Pay Button - Compact */}
              <button
                disabled={isPaying || selectedPhotos.length === 0}
                onClick={handlePayment}
                className="group px-4 lg:px-6 py-2 h-full rounded-xl font-bold bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-500 disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300 text-white shadow-lg hover:shadow-xl active:scale-95 text-xs lg:text-sm overflow-hidden whitespace-nowrap flex-shrink-0 min-w-[100px]"
              >
                {isPaying ? (
                  <span className="flex items-center justify-center gap-1.5">
                    <div className="w-4 h-4 border-2 border-white/80 border-t-white rounded-full animate-spin"></div>
                    <span className="hidden lg:inline">Processing</span>
                  </span>
                ) : (
                  <span className="relative z-10">
                    Pay ₹{totalAmount}
                  </span>
                )}
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </button>
            </div>

            {/* ✅ Compact Status - Inline */}
            {paymentStatus && (
              <div className={`flex items-center px-3 lg:px-4 min-w-[100px]`}>
                {paymentStatus === "pending" && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xs font-semibold text-yellow-600 dark:text-yellow-400 flex items-center gap-1 px-2 py-1 bg-yellow-50/60 dark:bg-yellow-900/40 rounded-full border border-yellow-200/50 dark:border-yellow-800/50"
                  >
                    👆 UPI
                  </motion.span>
                )}
                {paymentStatus === "success" && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1 px-2 py-1 bg-green-50/60 dark:bg-green-900/40 rounded-full border border-green-200/50 dark:border-green-800/50"
                  >
                    ✅ Done
                  </motion.span>
                )}
                {paymentStatus === "failed" && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xs font-semibold text-red-600 dark:text-red-400 flex items-center gap-1 px-2 py-1 bg-red-50/60 dark:bg-red-900/40 rounded-full border border-red-200/50 dark:border-red-800/50"
                  >
                    ❌ Failed
                  </motion.span>
                )}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default GalleryHeader;
