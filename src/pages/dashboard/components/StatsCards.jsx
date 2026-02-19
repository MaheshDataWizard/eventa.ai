import { useEarningsData } from "../../../hooks/useEarningsData";
import { motion } from "framer-motion";

const StatsCards = ({ events = [] }) => {
  const totalEvents = events?.length || 0;
  const publicEvents = events?.filter((e) => e.isPublic).length || 0;
  const { totalEarnings, loading } = useEarningsData();
  const hasPayments = totalEarnings > 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="max-w-7xl bg-gradient-to-br from-gray-900/80 to-black/80 dark:from-gray-900/90 dark:to-black/90 rounded-3xl p-2 shadow-2xl border border-white/5"
    >
      <div className="mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.05 }}
            whileHover={{ scale: 1.01 }}
            className="rounded-xl p-6 lg:p-8 bg-gradient-to-br from-emerald-700 to-emerald-500 text-white shadow-md border border-emerald-800/20 flex flex-col justify-center items-center h-36 md:h-40"
            role="region"
            aria-label="Total Events"
          >
            <div className="text-xs uppercase opacity-80 tracking-wide text-center font-semibold">
              Total Events
            </div>
            <div className="mt-3 text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-none">
                {totalEvents.toLocaleString()}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.12 }}
            whileHover={{ scale: 1.01 }}
            className="rounded-xl p-6 lg:p-8 bg-gradient-to-br from-indigo-700 to-blue-600 text-white shadow-md border border-blue-900/20 flex flex-col justify-center items-center h-36 md:h-40"
            role="region"
            aria-label="Public Galleries"
          >
            <div className="text-xs uppercase opacity-80 tracking-wide text-center font-semibold">
              Public Galleries
            </div>
            <div className="mt-3 text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-none">
                {publicEvents.toLocaleString()}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.18 }}
            whileHover={{ scale: 1.01 }}
            className="rounded-xl p-6 lg:p-8 bg-gradient-to-br from-orange-600 to-rose-600 text-white shadow-md border border-orange-900/20 flex flex-col justify-center items-center h-36 md:h-40 relative overflow-hidden"
            role="region"
            aria-label="Total Earnings"
          >
            <div className="text-xs uppercase opacity-80 tracking-wide text-center font-semibold relative z-10">
              Total Earnings
            </div>
            <div className="mt-3 text-center relative z-10">
              <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-none">
                ₹{loading ? "…" : totalEarnings}
              </div>
              {!hasPayments && (
                <div className="mt-2 text-sm opacity-80">Configure payments</div>
              )}
            </div>
            <div className="absolute inset-0 opacity-12 pointer-events-none bg-gradient-to-r from-white/0 via-white/6 to-white/0 transform -skew-x-12" />
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default StatsCards;