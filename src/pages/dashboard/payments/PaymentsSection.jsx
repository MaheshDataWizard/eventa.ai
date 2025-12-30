import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../../../context/AppContext";

const PaymentsSection = () => {
  const { backendUrl, user } = useAppContext();
  const [earnings, setEarnings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [totalImagesDownloaded, setTotalImagesDownloaded] = useState(0);
  const [totalPayments, setTotalPayments] = useState(0);
  const [failedPayments, setFailedPayments] = useState(0);

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`${backendUrl}/api/payment/earnings`, {
          withCredentials: true,
        });

        if (data.success) {
          setEarnings(data.earnings);
          setTotalEarnings(data.totalEarnings);
          setTotalImagesDownloaded(data.totalImagesDownloaded || 0);
          setTotalPayments(data.totalPayments || 0);
          setFailedPayments(data.totalFailedPayments || 0);
        }
      } catch (error) {
        const errorMessage = error.response?.data?.message || "Failed to fetch earnings";
        toast.error(errorMessage);
        console.error("Failed to fetch earnings", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchEarnings();
  }, [user, backendUrl]);

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-6xl mx-auto bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/20 dark:border-gray-700/50"
      >
        <div className="flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-blue-400/50 border-t-blue-400 rounded-full animate-spin"></div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-6 lg:p-10 shadow-2xl border border-white/20 dark:border-gray-700/50"
    >
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl lg:text-4xl font-bold bg-linear-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent mb-6">
          Earnings Dashboard
        </h2>
        
        {/* Compact Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="group bg-linear-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/30 dark:to-emerald-800/30 backdrop-blur-sm p-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-200/50 dark:border-emerald-500/30 hover:-translate-y-1 text-emerald-800 dark:text-emerald-200"
          >
            <div className="text-xl mb-1">₹</div>
            <p className="text-xs opacity-90 uppercase tracking-wide mb-1">Total Earnings</p>
            <p className="text-2xl font-bold">{totalEarnings.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="group bg-linear-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 backdrop-blur-sm p-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-200/50 dark:border-blue-500/30 hover:-translate-y-1 text-blue-800 dark:text-blue-200"
          >
            <div className="text-xl mb-1">📸</div>
            <p className="text-xs opacity-90 uppercase tracking-wide mb-1">Images Downloaded</p>
            <p className="text-2xl font-bold">{totalImagesDownloaded.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="group bg-linear-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 backdrop-blur-sm p-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-indigo-200/50 dark:border-indigo-500/30 hover:-translate-y-1 text-indigo-800 dark:text-indigo-200"
          >
            <div className="text-xl mb-1">✓</div>
            <p className="text-xs opacity-90 uppercase tracking-wide mb-1">Successful Payments</p>
            <p className="text-2xl font-bold">{totalPayments}</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="group bg-linear-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 backdrop-blur-sm p-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-orange-200/50 dark:border-orange-500/30 hover:-translate-y-1 text-orange-800 dark:text-orange-200"
          >
            <div className="text-xl mb-1">✕</div>
            <p className="text-xs opacity-90 uppercase tracking-wide mb-1">Failed Payments</p>
            <p className="text-2xl font-bold">{failedPayments}</p>
          </motion.div>
        </div>
      </div>

      {/* Compact Earnings List */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold bg-linear-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent mb-6">
          Earnings by Event
        </h3>

        {earnings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-linear-to-r from-gray-50/50 to-gray-100/50 dark:from-gray-800/50 dark:to-gray-900/50 rounded-xl border-2 border-dashed border-gray-200/50 dark:border-gray-600/50"
          >
            <div className="w-20 h-20 mx-auto mb-4 bg-linear-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 rounded-2xl flex items-center justify-center shadow-lg border border-blue-200/50">
              <span className="text-2xl">📸</span>
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No Earnings Yet</h4>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-sm mx-auto">
              Start sharing your events and watch your earnings grow!
            </p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {earnings.map((earning, index) => (
              <motion.div
                key={earning.eventId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="group bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl rounded-xl p-5 border border-white/30 dark:border-gray-700/50 hover:border-white/50 dark:hover:border-gray-600/70 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {/* Compact Index Badge */}
                    <div className="w-10 h-10 bg-linear-to-br from-indigo-400/70 to-purple-400/70 dark:from-indigo-500/60 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md shrink-0 border border-indigo-300/50">
                      #{index + 1}
                    </div>
                    
                    {/* Compact Event Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-1 truncate">
                        {earning.eventName}
                      </h4>
                      <div className="flex flex-wrap gap-3 text-xs text-gray-600 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                          {earning.imagesDownloaded} images
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                          {earning.paymentCount} payments
                        </span>
                        {earning.failedPayments > 0 && (
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                            {earning.failedPayments} failed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Compact Earnings Amount */}
                  <div className="text-right shrink-0">
                    <p className="text-2xl font-black bg-linear-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent mb-1">
                      ₹{earning.totalAmount.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(earning.lastPaymentDate).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PaymentsSection;
