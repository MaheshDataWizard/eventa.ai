import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import StatsCards from "./StatsCards";
import { useAppContext } from "../../../context/AppContext";
import ThemeToggleBtn from "../../../components/ThemeToggleBtn";
import DeleteModal from "./DeleteModal";
import { useDeleteProfile } from "../../../hooks/useDeleteProfile";

const DashboardHeader = ({ user, events, logout }) => {
  const { theme, setTheme } = useAppContext();
  const [showMenu, setShowMenu] = useState(false);

  // 🎉 Clean hook usage!
  const {
    deleteStep,
    deleteOtp,
    setDeleteOtp,
    isLoading,
    sendDeleteOTP,
    verifyDeleteOTP,
    openDeleteModal,
    closeDeleteModal,
  } = useDeleteProfile(logout);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto mb-10"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl text-black dark:text-white">
            Welcome back, <span className="text-primary">{user?.name}!</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your events and earnings
          </p>
        </div>

        <div className="flex items-center justify-between w-full gap-4 md:gap-4">
          <ThemeToggleBtn theme={theme} setTheme={setTheme} />

          {/* Profile Section - Mobile Optimized */}
          <div className="relative md:ml-auto">
            <motion.button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-2 px-3 py-2 text-black dark:text-white rounded-xl font-medium shadow-md border-2 border-black dark:border-white hover:scale-105 hover:border-indigo-500 transition-all duration-300 min-w-0"
            >
              {/* Mobile: Avatar only | Desktop: Profile text */}
              <span className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {user?.name?.charAt(0)?.toUpperCase()}
              </span>
              <span className="hidden md:inline truncate max-w-[120px]">
                {user?.name}
              </span>
              <svg
                className={`w-4 h-4 transition-transform ${
                  showMenu ? "rotate-180" : ""
                } flex-shrink-0 ml-1`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </motion.button>

            {/* Mobile: Full-width dropdown */}
            <AnimatePresence>
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="absolute right-0 top-full mt-2 w-72 sm:w-80 md:w-64 bg-white dark:bg-gray-800 border-2 border-black dark:border-white rounded-2xl shadow-2xl z-50 origin-top-right md:right-auto md:left-1/2 md:-translate-x-1/2"
                >
                  {/* User Info */}
                  <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {user?.email}
                    </p>
                  </div>

                  <div className="py-2">
                    <button
                      onClick={() => {
                        setShowMenu(false);
                        // Navigate to settings
                      }}
                      className="w-full text-left px-6 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      Profile Settings
                    </button>

                    <button
                      onClick={() => {
                        setShowMenu(false);
                        logout();
                      }}
                      className="w-full text-left px-6 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      Logout
                    </button>

                    <div className="border-t border-gray-100 dark:border-gray-700">
                      <button
                        onClick={() => {
                          setShowMenu(false);
                          openDeleteModal();
                        }}
                        className="w-full text-left px-6 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        Delete Profile
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <StatsCards events={events} />

      <DeleteModal
        isOpen={deleteStep !== "closed"}
        step={deleteStep}
        isLoading={isLoading}
        onClose={closeDeleteModal}
        onSendOTP={sendDeleteOTP}
        onVerifyDelete={verifyDeleteOTP}
        otpValue={deleteOtp}
        onOtpChange={setDeleteOtp}
        email={user?.email}
      />
    </motion.div>
  );
};

export default DashboardHeader;
