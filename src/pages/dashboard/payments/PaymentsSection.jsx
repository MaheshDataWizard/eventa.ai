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

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/payment/earnings`, {
          withCredentials: true,
        });

        if (data.success) {
          setEarnings(data.earnings);
          setTotalEarnings(data.totalEarnings);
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
        className="max-w-6xl mx-auto bg-white dark:bg-gray-800 rounded-2xl p-10 shadow-lg"
      >
        <div className="flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-10 shadow-lg"
    >
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Earnings Dashboard</h2>
          <div className="bg-linear-to-r from-green-500 to-blue-600 text-white p-6 rounded-xl">
          <p className="text-sm opacity-90">Total Earnings</p>
          <p className="text-3xl font-bold">₹{totalEarnings}</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold mb-4">Earnings by Event</h3>

        {earnings.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            No earnings yet. Start sharing your events!
          </p>
        ) : (
          earnings.map((earning) => (
            <motion.div
              key={earning.eventId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 border border-gray-200 dark:border-gray-600"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-semibold text-lg">{earning.eventName}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {earning.paymentCount} payments • {earning.photoCount} photos sold
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">₹{earning.totalAmount}</p>
                  <p className="text-sm text-gray-500">
                    Latest: {new Date(earning.lastPaymentDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
};

export default PaymentsSection;
