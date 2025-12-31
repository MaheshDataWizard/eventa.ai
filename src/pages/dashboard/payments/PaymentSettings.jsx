import React, { useState } from "react";
import { motion } from "motion/react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../../../context/AppContext";

const PaymentSettings = () => {
  const { backendUrl } = useAppContext();
  const [credentials, setCredentials] = useState({
    phonepeMerchantId: "",
    phonepeSaltKey: "",
    phonepeSaltIndex: "1",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${backendUrl}/api/payment/payment-config`, credentials, {
        withCredentials: true,
      });
      toast.success("Payment credentials secured!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto bg-gradient-to-br from-white/90 via-white/70 to-blue-50/80 dark:from-gray-900/90 dark:via-gray-800/70 dark:to-blue-900/40 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl border border-white/40 dark:border-blue-500/30"
    >
      {/* Secure Vault Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20 dark:border-blue-500/30">
        {/* <motion.div 
          className="w-12 h-12 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg border-2 border-white/50"
          animate={{ rotate: loading ? [0, 360] : 0 }}
          transition={{ duration: 2, repeat: loading ? Infinity : 0 }}
        >
          <span className="text-xl font-bold text-white drop-shadow-md">🔒</span>
        </motion.div> */}
        <div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-blue-300 dark:to-emerald-300 bg-clip-text text-transparent">
            Secure Payouts
          </h2>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-medium tracking-wide">PhonePe Integration</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Merchant ID */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="group"
        >
          <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full group-hover:scale-125 transition-transform" />
            Merchant ID
          </label>
          <input
            name="phonepeMerchantId"
            value={credentials.phonepeMerchantId}
            onChange={handleChange}
            placeholder="PGTESTPAYUAT86"
            className="w-full p-3 rounded-xl bg-white/80 dark:bg-gray-800/60 dark:text-white backdrop-blur-sm border border-gray-200/60 dark:border-blue-500/40 hover:border-blue-400/70 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-sm shadow-sm hover:shadow-md transition-all duration-300"
            required
          />
        </motion.div>

        {/* Salt Key */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="group relative"
        >
          <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full group-hover:scale-125 transition-transform" />
            Secret Key
          </label>
          <input
            type="password"
            name="phonepeSaltKey"
            value={credentials.phonepeSaltKey}
            onChange={handleChange}
            placeholder="Your secret salt key"
            className="w-full p-3 rounded-xl bg-white/80 dark:bg-gray-800/60 dark:text-white backdrop-blur-sm border border-gray-200/60 dark:border-emerald-500/40 hover:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-sm shadow-sm hover:shadow-md transition-all duration-300 pr-10"
            required
          />
          <div className="absolute right-3 top-9 text-xs text-gray-400 group-hover:text-emerald-500 transition-colors">🔐</div>
        </motion.div>

 {/* Action Button */}
 <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-bold py-3 px-6 rounded-xl shadow-xl hover:shadow-2xl border-0 text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Securing...
            </>
          ) : (
            <>
              <span>🔒</span>
              Activate Payouts
            </>
          )}
        </motion.button>
      </form>

      {/* Trust Badge */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4 pt-3 border-t border-gray-100/50 dark:border-gray-700/50"
      >
        Your credentials are encrypted with bank-grade security
      </motion.p>
    </motion.div>
  );
};

export default PaymentSettings;
