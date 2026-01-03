import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactUs from "../components/ContactUs";
import LoginModal from "../components/auth/LoginModal";
import { motion } from "motion/react";
import Hero from "../components/Hero";

const Home = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);

  const photographerInfo = {
    name: "Eventa.ai Team",
    email: "hello@eventa.ai",
  };

  return (
    <div className="dark:bg-black relative min-h-screen">
      {/* 1. NAVBAR - Perfect top alignment */}
      <Navbar onLoginClick={() => setShowLoginModal(true)} />

      {/* 2. HERO - Perfect padding match */}
      <section className="px-4 sm:px-6 lg:px-8 py-8">
        <Hero />
      </section>

      {/* 3. CONTACT - Perfect padding */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50">
        <div className="max-w-4xl mx-auto">
          <ContactUs />
        </div>
      </section>

      {/* 4. FOOTER - Perfect bottom alignment */}
      <Footer
        className="!mt-0 px-6 lg:px-8 py-24 pt-20 pb-12 border-t-0"
        showSocial={true}
      />

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </div>
  );
};

export default Home;
