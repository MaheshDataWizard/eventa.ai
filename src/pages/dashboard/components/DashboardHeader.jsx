// pages/dashboard/components/DashboardHeader.jsx
import React from "react";
import { motion } from "motion/react";
import StatsCards from "./StatsCards";

const DashboardHeader = ({ user, events, logout }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto mb-10"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your events and earnings
          </p>
        </div>

        <button
          onClick={logout}
          className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium shadow-md transition-all"
        >
          Logout
        </button>
      </div>

      <StatsCards events={events} />
    </motion.div>
  );
};

export default DashboardHeader;
