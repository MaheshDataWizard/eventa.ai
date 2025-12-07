import React, { useState } from "react";
import assets from "../assets/assets";
import ThemeToggleBtn from "./ThemeToggleBtn";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const Navbar = ({ theme, setTheme }) => {
  const [sideBarOpen, setSideBarOpen] = useState(false);
  const navigate = useNavigate();
  const { cartItem, setShowPayment } = useAppContext();
  
  // ✅ ONLY ADDED: Cart count calculation
  const cartCount = cartItem ? cartItem.length : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70"
    >
      {/* ✅ LOGO - UNCHANGED */}
      <p className="p-2 text-2xl font-black dark:text-white">
        eventa.<span className="text-primary">ai</span>
      </p>

      {/* ✅ SIDEBAR - UNCHANGED */}
      <div
        className={`text-gray-700 dark:text-white sm:text:sm ${
          !sideBarOpen
            ? "max-sm:w-0 overflow-hidden"
            : "max-sm:w-60 max-sm:pl-10"
        } max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:backdrop-blur-xl max-sm:text-white max-sm:pt-20 flex sm:items-center gap-5 transition-all`}
      >
        <img
          src={assets.close_icon}
          onClick={() => setSideBarOpen(false)}
          className="w-5 absolute right-4 top-4 sm:hidden"
          alt=""
        />
        <div>
          <a
            onClick={() => navigate("/login")}
            className="sm:hidden sm:hover:border-b border-2 border-black px-4 py-2 w-[80%] rounded-md bg-black"
          >
            login
          </a>
        </div>
      </div>

      {/* ✅ RIGHT SECTION - ONLY CART FIXED */}
      <div className="flex items-center gap-2 sm:gap-4">
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />
        
        <img
          src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon}
          onClick={() => setSideBarOpen(true)}
          className="w-9 sm:hidden"
          alt=""
        />

        {/* ✅ FIXED CART - SAME POSITION/SIZE */}
        <div
          className="relative cursor-pointer"
          onClick={() => setShowPayment(true)}  // ✅ Works now
        >
          <img src={assets.cart_icon} alt="cart" className="w-6 opacity-80" />
          
          {/* ✅ FIXED BADGE - Only shows when > 0 */}
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 text-xs text-white bg-black dark:bg-primary w-[18px] h-[18px] rounded-full flex items-center justify-center font-medium">
              {cartCount}
            </span>
          )}
        </div>

        {/* ✅ LOGIN BUTTON - UNCHANGED */}
        <a
          onClick={() => navigate("/login")}
          className="text-sm max-sm:hidden flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all"
        >
          login <img src={assets.arrow_icon} alt="" width={14} />
        </a>
      </div>
    </motion.div>
  );
};

export default Navbar;
