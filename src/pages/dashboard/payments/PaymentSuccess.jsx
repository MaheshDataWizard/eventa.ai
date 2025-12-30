import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../../../context/AppContext";
import { downloadFileFromUrl } from "../../../utils/downloadFile";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [downloadUrls, setDownloadUrls] = useState([]);
  const [status, setStatus] = useState("Verifying payment...");
  const [loading, setLoading] = useState(true);
  const { backendUrl } = useAppContext();
  const eventShareCode = sessionStorage.getItem("paymentEventShareCode");

  useEffect(() => {
    const txn = searchParams.get("txn");
    if (!txn) {
      setStatus("❌ Invalid payment reference");
      setLoading(false);
      return;
    }

    const redirectToEvent = () => {
      if (eventShareCode) {
        navigate(`/event/${eventShareCode}`, { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    };

    let attempts = 0;
    const maxAttempts = 5;

    const verify = async () => {
      attempts++;
      try {
        const statusRes = await axios.get(`${backendUrl}/api/payment/status/${txn}`);
        const paymentStatus = statusRes.data.status;

        if (paymentStatus === "COMPLETED") {
          const downloadRes = await axios.get(
            `${backendUrl}/api/download/after-payment?merchantTransactionId=${txn}`
          );
          setDownloadUrls(downloadRes.data.urls);
          
          downloadRes.data.urls.forEach((file) => {
            downloadFileFromUrl(file.url, file.key.split("/").pop());
          });

          setStatus("✅ Payment successful!");
          setLoading(false);
          return;
        }
        if (paymentStatus === "FAILED") {
          setStatus("❌ Payment failed");
          setLoading(false);
          setTimeout(redirectToEvent, 3000);
          return;
        }

        if (attempts < maxAttempts) {
          setTimeout(verify, 3000);
        } else {
          setStatus("⏳ Payment verification timed out");
          setLoading(false);
          setTimeout(redirectToEvent, 2000);
        }
      } catch (err) {
        console.error("Payment verification error:", err);
        setStatus("❌ Unable to verify payment");
        setLoading(false);
        setTimeout(redirectToEvent, 2000);
      }
    };

    verify();
  }, [backendUrl, eventShareCode, navigate, searchParams]);

  const handleDownloadAll = () => {
    downloadUrls.forEach((file) => {
      downloadFileFromUrl(file.url, file.key.split("/").pop());
    });
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-900/30 dark:to-purple-900/30 p-3 sm:p-4"
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="w-full max-w-sm bg-white/90 dark:bg-slate-800/90 backdrop-blur-2xl rounded-xl p-5 sm:p-6 shadow-xl border border-white/30 dark:border-slate-700/50 text-center"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 bg-linear-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/40 rounded-lg flex items-center justify-center shadow-lg border border-indigo-200/50">
            <div className="w-7 h-7 sm:w-8 sm:h-8 border-3 border-indigo-400/50 border-t-indigo-400 rounded-full animate-spin"></div>
          </div>
          <h2 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-1 leading-tight">{status}</h2>
          <p className="text-xs text-gray-600 dark:text-gray-400">Verifying your payment...</p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-900/30 dark:to-purple-900/30 py-6 sm:py-8 px-3 sm:px-4"
    >
      <div className="max-w-sm sm:max-w-md mx-auto">
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-2xl rounded-xl p-5 sm:p-6 shadow-xl border border-white/40 dark:border-slate-700/60"
        >
          {/* Success Status */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-center mb-6 sm:mb-8"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 bg-linear-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 rounded-lg flex items-center justify-center shadow-lg border-2 border-emerald-200/60 dark:border-emerald-500/40">
              {status.includes("✅") ? (
                <span className="text-xl sm:text-2xl">✅</span>
              ) : status.includes("❌") ? (
                <span className="text-xl sm:text-2xl">❌</span>
              ) : (
                <div className="w-9 h-9 sm:w-10 sm:h-10 border-3 border-emerald-400/60 border-t-emerald-400 rounded-full animate-spin"></div>
              )}
            </div>
            <h1 className="text-lg sm:text-xl font-bold bg-linear-to-r from-gray-800 to-gray-600 dark:from-slate-200 dark:to-slate-400 bg-clip-text text-transparent mb-2 leading-tight">
              {status}
            </h1>
            {searchParams.get("txn") && (
              <div className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-linear-to-r from-gray-50/60 to-gray-100/60 dark:from-slate-800/60 dark:to-slate-700/60 rounded-lg text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-medium border border-gray-200/50 dark:border-slate-600/50 shadow-sm">
                <span className="text-sm">📋</span>
                Transaction: {searchParams.get("txn")}
              </div>
            )}
          </motion.div>

          {/* Downloads Section */}
          {downloadUrls.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="mb-6 sm:mb-8"
            >
              <div className="text-center mb-5 sm:mb-6">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-1">
                  📸 Your Photos ({downloadUrls.length})
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Click to download all photos
                </p>
              </div>

              <motion.button
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownloadAll}
                className="w-full group bg-linear-to-br from-emerald-500 to-emerald-600 dark:from-emerald-600 dark:to-emerald-700 text-white font-bold py-3 sm:py-4 px-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-white/30 hover:border-white/50 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <span className="text-lg sm:text-xl">🎁</span>
                Download All {downloadUrls.length} Photos
              </motion.button>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="flex flex-col sm:flex-row gap-3 pt-4 sm:pt-6 border-t border-gray-100/60 dark:border-slate-700/60"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadAll}
              disabled={!downloadUrls.length}
              className="flex-1 group bg-linear-to-br from-indigo-500 to-indigo-600 dark:from-indigo-600 dark:to-indigo-700 hover:from-indigo-600 hover:to-indigo-700 text-white font-semibold py-3 sm:py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/30 hover:border-white/50 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              📥 Download All
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/event/${eventShareCode}`, { replace: true })}
              className="flex-1 group bg-linear-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 hover:from-slate-200 hover:to-slate-300 dark:hover:from-slate-700 dark:hover:to-slate-600 text-slate-800 dark:text-slate-200 font-semibold py-3 sm:py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200/60 dark:border-slate-600/60 hover:-translate-y-0.5 text-sm sm:text-base"
            >
              ← Back to Event
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PaymentSuccess;