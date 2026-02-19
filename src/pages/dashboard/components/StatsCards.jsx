import React from "react";
import { useEarningsData } from "../../../hooks/useEarningsData";
import { motion } from "motion/react";

const StatsCards = ({ events = [] }) => {
  const totalEvents = events?.length || 0;
  const publicEvents = events?.filter((e) => e.isPublic).length || 0;
  const { totalEarnings, loading } = useEarningsData();
  const hasPayments = totalEarnings > 0;

  const cardData = [
    {
      label: "Total Events",
      value: totalEvents,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      gradient: "from-emerald-500 to-teal-600",
      delay: 0.1,
    },
    {
      label: "Public Galleries",
      value: publicEvents,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      gradient: "from-indigo-500 to-purple-600",
      delay: 0.2,
    },
    {
      label: "Total Earnings",
      value: loading ? "…" : `₹${totalEarnings}`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zM12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
        </svg>
      ),
      gradient: "from-orange-500 to-rose-500",
      delay: 0.3,
      extra: !hasPayments && !loading ? "Setup Payments" : null,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 mb-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cardData.map((card, idx) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: card.delay, duration: 0.4 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="group relative overflow-hidden bg-white/70 dark:bg-gray-900/40 backdrop-blur-md rounded-3xl p-6 border border-gray-200/50 dark:border-white/10 shadow-xl"
          >
            {/* Background Glow */}
            <div className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${card.gradient} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity duration-500`} />

            <div className="relative flex flex-col h-full">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${card.gradient} text-white shadow-lg`}>
                  {card.icon}
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                    Live Status
                  </span>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-medium text-emerald-500">Active</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">
                  {card.label}
                </p>
                <h3 className="text-3xl lg:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                  {card.value}
                </h3>
              </div>

              {card.extra && (
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/5">
                  <span className="text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors cursor-pointer flex items-center gap-1">
                    {card.extra}
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StatsCards;
