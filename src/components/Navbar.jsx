import React, { useState } from "react";
import assets from "../assets/assets";
import ThemeToggleBtn from "./ThemeToggleBtn";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const Navbar = ({ onLoginClick }) => {
  const navigate = useNavigate();
  const { cartItem, setShowPayment, theme, user } = useAppContext();
  
  // ✅ ONLY ADDED: Cart count calculation
  const cartCount = cartItem ? cartItem.length : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex justify-between items-center px-4 sm:px-6 lg:px-8 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70"
    >
      {/* ✅ LOGO - Perfectly aligned with Footer */}
      <p className="p-2 text-2xl font-black dark:text-white">
        eventa.<span className="text-primary">ai</span>
      </p>

      {/* ✅ RIGHT SECTION - Same gap as Footer */}
      <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
        <ThemeToggleBtn />
        
        {/* ✅ LOGIN BUTTON - Direct button for all screen sizes */}
        {user ? (
          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm flex items-center gap-2 bg-primary text-white px-4 sm:px-5 py-2 rounded-full cursor-pointer hover:scale-103 transition-all shadow-sm hover:shadow-md whitespace-nowrap"
          >
            Dashboard <img src={assets.arrow_icon} alt="" width={14} />
          </button>
        ) : (
          <button
            onClick={onLoginClick}
            className="text-sm flex items-center gap-2 bg-primary text-white px-4 sm:px-5 py-2 rounded-full cursor-pointer hover:scale-103 transition-all shadow-sm hover:shadow-md whitespace-nowrap"
          >
            Login <img src={assets.arrow_icon} alt="" width={14} />
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default Navbar;
