import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../../../context/AppContext";
import ThemeToggleBtn from "../../../components/ThemeToggleBtn";
import DeleteModal from "./DeleteModal";
import { useDeleteProfile } from "../../../hooks/useDeleteProfile";

const DashboardNavbar = ({ user, events, logout, activeTab, setActiveTab }) => {
  const { theme, setTheme } = useAppContext();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNavMenu, setShowNavMenu] = useState(false);

  const tabs = [
    { id: "events", label: "Events" },
    { id: "event-settings", label: "Event Settings" },
    { id: "payments", label: "Payments" },
    { id: "settings", label: "Payment Config" },
  ];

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

  const tabClass = (tabId) =>
    activeTab === tabId
      ? "text-black dark:text-white shadow-lg bg-white/80 dark:bg-gray-700/80 border-2 border-black/20 dark:border-white/20 relative z-10"
      : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-700/50 hover:shadow-md hover:border-black/30 dark:hover:border-white/30 transition-all duration-300 relative z-0";

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-0"
      >
        {/* Main Navbar */}
        <div className="flex items-center justify-between py-6 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-black dark:text-white">
                Eventa.ai
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Dashboard
              </p>
            </div>
          </div>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggleBtn theme={theme} setTheme={setTheme} />
            
            {/* Profile Dropdown */}
            <div className="relative">
              <motion.button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 px-4 py-2 text-black dark:text-white rounded-xl font-medium shadow-md border-2 border-black dark:border-white hover:scale-105 hover:border-indigo-500 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </span>
                <span className="max-w-[100px] truncate hidden lg:inline">
                  {user?.name}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform ${showProfileMenu ? "rotate-180" : ""} shrink-0`}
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

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-gray-800 border-2 border-black dark:border-white rounded-2xl shadow-2xl z-50 origin-top-right"
                  >
                    <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                        {user?.email}
                      </p>
                    </div>
                    <div className="py-2">
                      <motion.button
                        onClick={() => {
                          setShowProfileMenu(false);
                          // Navigate to settings
                        }}
                        className="w-full text-left px-6 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        whileHover={{ backgroundColor: "rgba(0,0,0,0.05)" }}
                      >
                        Profile Settings
                      </motion.button>
                      <motion.button
                        onClick={() => {
                          setShowProfileMenu(false);
                          logout();
                        }}
                        className="w-full text-left px-6 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        whileHover={{ backgroundColor: "rgba(0,0,0,0.05)" }}
                      >
                        Logout
                      </motion.button>
                      <div className="border-t border-gray-100 dark:border-gray-700">
                        <motion.button
                          onClick={() => {
                            setShowProfileMenu(false);
                            openDeleteModal();
                          }}
                          className="w-full text-left px-6 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          whileHover={{ backgroundColor: "rgba(239,68,68,0.1)" }}
                        >
                          Delete Profile
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <motion.button
            onClick={() => setShowMenu(!showMenu)}
            className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>
        </div>

        {/* Tabs - Desktop */}
        <div className="hidden md:block mb-12">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-100/50 to-gray-200/50 dark:from-gray-800/50 dark:to-gray-900/50 backdrop-blur-sm rounded-2xl -z-10 shadow-2xl" />
            <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md rounded-3xl p-1.5 shadow-2xl border border-gray-200/50 dark:border-gray-700/50 relative z-0">
              <div className="flex items-stretch gap-1.5">
                {tabs.map((tab, index) => (
                  <React.Fragment key={tab.id}>
                    <motion.button
                      className={`flex-1 py-4 px-6 lg:px-8 rounded-2xl font-bold text-base shadow-md transition-all duration-300 flex items-center justify-center min-h-[56px] ${tabClass(tab.id)} hover:-translate-y-px`}
                      onClick={() => setActiveTab(tab.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {tab.label}
                    </motion.button>
                    {index < tabs.length - 1 && (
                      <div className="w-px bg-gradient-to-b from-gray-300 to-transparent dark:from-gray-600 self-stretch shadow-sm" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile Tabs + Profile Menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl w-full rounded-3xl p-6 border border-white/50 dark:border-gray-700/50 shadow-2xl mb-8"
          >
            {/* Mobile Tabs */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {tabs.slice(0, 2).map((tab) => (
                <motion.button
                  key={tab.id}
                  className={`py-4 px-6 rounded-2xl font-semibold text-base shadow-md ${tabClass(tab.id)}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setShowMenu(false);
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {tab.label}
                </motion.button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              {tabs.slice(2).map((tab) => (
                <motion.button
                  key={tab.id}
                  className={`py-4 px-6 rounded-2xl font-semibold text-base shadow-md ${tabClass(tab.id)}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setShowMenu(false);
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {tab.label}
                </motion.button>
              ))}
            </div>

            {/* Profile Section in Mobile Menu */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{user?.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{user?.email}</p>
                </div>
              </div>
              <div className="space-y-2">
                <motion.button
                  onClick={() => {
                    setShowMenu(false);
                    // Navigate to settings
                  }}
                  className="w-full text-left px-6 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                  whileHover={{ x: 4 }}
                >
                  Profile Settings
                </motion.button>
                <motion.button
                  onClick={() => {
                    setShowMenu(false);
                    logout();
                  }}
                  className="w-full text-left px-6 py-3 text-sm font-medium text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                  whileHover={{ x: 4 }}
                >
                  Logout
                </motion.button>
                <motion.button
                  onClick={() => {
                    setShowMenu(false);
                    openDeleteModal();
                  }}
                  className="w-full text-left px-6 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                  whileHover={{ x: 4 }}
                >
                  Delete Profile
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Modal */}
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
    </>
  );
};

export default DashboardNavbar;
