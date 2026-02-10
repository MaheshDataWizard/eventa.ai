import { useEarningsData } from "../../../hooks/useEarningsData";
import { motion } from 'framer-motion';

const StatsCards = ({ events }) => {
  const totalEvents = events.length;
  const publicEvents = events.filter(e => e.isPublic).length;
  const { totalEarnings, loading } = useEarningsData();
  const hasPayments = totalEarnings > 0;


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-6 lg:p-8 shadow-2xl border border-white/20 dark:border-gray-700/50 my-12"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Total Events Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className="group bg-gradient-to-br from-emerald-100 via-emerald-200 to-teal-200 dark:from-emerald-900/40 dark:via-emerald-800/50 dark:to-teal-900/40 backdrop-blur-sm p-6 lg:p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-emerald-200/60 dark:border-emerald-500/40 hover:border-emerald-400/70 text-emerald-800 dark:text-emerald-200"
        >
          <p className="text-xs opacity-90 uppercase tracking-wide mb-3 text-center font-medium">Total Events</p>
          <p className="text-3xl lg:text-4xl font-black text-center">{totalEvents.toLocaleString()}</p>
        </motion.div>

        {/* Public Galleries Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className="group bg-gradient-to-br from-blue-100 via-blue-200 to-indigo-200 dark:from-blue-900/40 dark:via-blue-800/50 dark:to-indigo-900/40 backdrop-blur-sm p-6 lg:p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-blue-200/60 dark:border-blue-500/40 hover:border-blue-400/70 text-blue-800 dark:text-blue-200"
        >
          <p className="text-xs opacity-90 uppercase tracking-wide mb-3 text-center font-medium">Public Galleries</p>
          <p className="text-3xl lg:text-4xl font-black text-center">{publicEvents.toLocaleString()}</p>
        </motion.div>

        {/* Earnings Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className="group bg-gradient-to-br from-orange-100 via-orange-200 to-rose-200 dark:from-orange-900/40 dark:via-orange-800/50 dark:to-rose-900/40 backdrop-blur-sm p-6 lg:p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-orange-200/60 dark:border-orange-500/40 hover:border-orange-400/70 text-orange-800 dark:text-orange-200 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 to-rose-400/10 -skew-x-12 -translate-x-8 group-hover:translate-x-0 transition-transform duration-700"></div>
          <p className="text-xs opacity-90 uppercase tracking-wide mb-3 text-center font-medium relative z-10">Total Earnings</p>
          <p className="text-3xl lg:text-4xl font-black text-center relative z-10">₹{loading ? "…" : totalEarnings}</p>
          <p className="text-sm text-center mt-2 opacity-80 relative z-10">   {!hasPayments && (
            <span className="text-sm text-gray-500 mt-1">
              Configure payments
            </span>
          )}</p>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default StatsCards;