import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactUs from "../components/ContactUs";
import LoginModal from "../components/auth/LoginModal";
import { useAppContext } from "../context/AppContext";
import { motion } from "motion/react";

const Home = () => {
  const { theme } = useAppContext();
  const [showLoginModal, setShowLoginModal] = useState(false);

  return (
    <>
      <div className="dark:bg-black relative min-h-screen">
        <Navbar onLoginClick={() => setShowLoginModal(true)} />
        
        {/* Hero Section with App Info */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 sm:px-12 lg:px-24 xl:px-40 py-20 text-center"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to <span className="text-primary">Eventa.ai</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
            The ultimate platform for photographers to showcase and sell their event photos.
            Create beautiful galleries, share with clients, and get paid seamlessly.
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg"
            >
              <div className="text-4xl mb-4">📸</div>
              <h3 className="font-semibold text-lg mb-2">Easy Upload</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Upload photos in bulk and organize them by events
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg"
            >
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="font-semibold text-lg mb-2">Share Instantly</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Generate shareable links and QR codes for your galleries
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg"
            >
              <div className="text-4xl mb-4">💳</div>
              <h3 className="font-semibold text-lg mb-2">Get Paid</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Integrated payment system with UPI support
              </p>
            </motion.div>
          </div>
        </motion.section>

        <ContactUs />
        <Footer theme={theme} />
        <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      </div>
    </>
  );
};

export default Home;
