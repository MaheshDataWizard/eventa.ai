// pages/dashboard/components/DashboardHeader.jsx
import React from "react";
import { motion } from "motion/react";
import StatsCards from "./StatsCards";
import { useAppContext } from "../../../context/AppContext";
import ThemeToggleBtn from "../../../components/ThemeToggleBtn";

const DashboardHeader = ({ user, events, logout }) => {
  const { theme, setTheme } = useAppContext();
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto mb-10"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl text-black dark:text-white">Welcome back, <span className="text-primary">{user?.name}!</span> </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your events and earnings
          </p>
        </div>

        <div className="flex gap-8">
          <ThemeToggleBtn theme={theme} setTheme={setTheme} />
          <button
            onClick={logout}
            className="px-4 py-2 text-black dark:text-white rounded-xl font-medium shadow-md border-2 border-black dark:border-white transition-all"
          >
            Logout
          </button>
        </div>
      </div>

      <StatsCards events={events} />
    </motion.div>
  );
};

export default DashboardHeader;
