import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../../../context/AppContext";
import ThemeToggleBtn from "../../../components/ThemeToggleBtn";
import DeleteModal from "./DeleteModal";
import { useDeleteProfile } from "../../../hooks/useDeleteProfile";

const DashboardNavbar = ({ user, events, logout, activeTab, setActiveTab }) => {
  const { theme, setTheme } = useAppContext();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const tabs = [
    { id: "events", label: "Events" },
    { id: "event-settings", label: "Event Settings" },
    { id: "payments", label: "Earnings" },
    { id: "subscriptions", label: "Subscriptions" },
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
        className="max-w-6xl mx-auto px-4 sm:px-6"
      >
        {/* Main Navbar */}
        <div className="flex items-center justify-between py-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <span className="text-white font-bold text-xs">E</span>
            </div>
            <div>
              <h1 className="hidden md:block text-xl md:text-2xl font-bold text-black dark:text-white">
                Eventa.ai
              </h1>
              <p className="hidden md:block text-sm text-gray-600 dark:text-gray-400">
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

          {/* Mobile Right Section */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggleBtn theme={theme} setTheme={setTheme} />

            {/* Mobile Profile Trigger */}
            <motion.button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowMenu(false);
              }}
              className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg border border-white/20"
              whileTap={{ scale: 0.9 }}
            > <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={() => {
                setShowMenu(!showMenu);
                setShowProfileMenu(false);
              }}
              className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors shadow-sm bg-white/50 dark:bg-gray-800/50"
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </motion.button>
          </div>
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

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl w-[calc(100%-2rem)] mx-auto rounded-3xl p-6 border border-white/50 dark:border-gray-700/50 shadow-[0_20px_50px_rgba(0,0,0,0.2)] mb-8 overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-6 text-gray-400 dark:text-gray-500 text-xs font-bold uppercase tracking-wider px-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
              Navigation
            </div>

            <div className="grid grid-cols-1 gap-3">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-base transition-all duration-200 text-left flex items-center justify-between ${activeTab === tab.id
                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                    : "bg-gray-50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setShowMenu(false);
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div layoutId="activeDot" className="w-2 h-2 bg-white rounded-full" />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Profile Menu */}
      <AnimatePresence>
        {showProfileMenu && (
          <div className="md:hidden px-4 mb-8">
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl w-full rounded-3xl p-6 border border-white/50 dark:border-gray-700/50 shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
            >
              <div className="flex items-center gap-4 mb-6 p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800/80 dark:to-gray-800/40 rounded-2xl border border-black/5 dark:border-white/5">

                <div className="overflow-hidden">
                  <p className="text-gray-900 dark:text-white text-xs truncate">{user?.name}</p>
                  <p className="hidden md:block text-sm text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
                </div>
              </div>

              <div className="space-y-2">
                <motion.button
                  onClick={() => {
                    setShowProfileMenu(false);
                    // Navigate to settings
                  }}
                  className="w-full text-left px-5 py-4 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-all flex items-center gap-3"
                  whileTap={{ x: 4 }}
                >
                  <div className="hidden md:block w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  Profile Settings
                </motion.button>

                <motion.button
                  onClick={() => {
                    setShowProfileMenu(false);
                    logout();
                  }}
                  className="w-full text-left px-5 py-4 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-all flex items-center gap-3"
                  whileTap={{ x: 4 }}
                >
                  <div className="hidden md:block w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1m0-11V7" />
                    </svg>
                  </div>
                  Logout
                </motion.button>

                <div className="pt-2">
                  <motion.button
                    onClick={() => {
                      setShowProfileMenu(false);
                      openDeleteModal();
                    }}
                    className="w-full text-left px-5 py-4 text-sm font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-all flex items-center gap-3"
                    whileTap={{ x: 4 }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </div>
                    Delete Profile
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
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
