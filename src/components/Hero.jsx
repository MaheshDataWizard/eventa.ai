import { motion } from "framer-motion";

const Hero = () => {
  return (
      <div className="max-w-7xl mx-auto text-center">
        {/* 1. YOUR EXACT HEADING */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-black dark:text-white bg-gradient-to-r from-gray-400 via-black to-gray-900 bg-clip-text text-transparent dark:from-white dark:to-gray-200 mb-6 lg:mb-8 leading-tight"
        >
          Welcome to <span className="text-primary block lg:inline mt-2 lg:mt-0">Eventa.ai</span>
        </motion.h1>

        {/* 2. YOUR EXACT SUBTEXT */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10 lg:mb-12 leading-relaxed px-4"
        >
          The ultimate platform for photographers to showcase and sell their event photos.
          Create beautiful galleries, share with clients, and get paid seamlessly.
        </motion.p>

        {/* 3. TOP BADGE - BELOW HEADING */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-12 lg:mb-16 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 backdrop-blur-sm border border-primary/20 text-primary text-sm lg:text-base font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 max-w-max mx-auto"
        >
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          Built for Modern Event Photographers
        </motion.div>

        {/* 4. STUNNING CTA BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mb-20 lg:mb-24 px-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="group relative px-10 sm:px-12 py-5 lg:py-6 rounded-2xl bg-gradient-to-r from-primary via-purple-600 to-indigo-600 text-white font-bold text-lg lg:text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Get Started Free</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute -bottom-1 left-0 w-0 h-1 bg-white group-hover:w-full transition-all duration-500" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="hidden lg:block px-10 sm:px-12 py-5 lg:py-6 rounded-2xl border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold text-lg lg:text-xl hover:bg-gray-50 dark:hover:bg-gray-800 hover:shadow-xl transition-all duration-300 backdrop-blur-sm"
          >
            Watch Demo Video
          </motion.button>
        </motion.div>

        {/* 5. INTERACTIVE FEATURE CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto mb-20 lg:mb-28 px-4">
          {/* Upload Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ delay: 0.6 }}
            className="group relative p-8 rounded-3xl bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border border-white/40 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden hover:bg-white/80 dark:hover:bg-gray-900/80"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="text-4xl lg:text-5xl group-hover:scale-110 transition-transform duration-300 mb-6">📸</div>
            <h3 className="font-black text-xl lg:text-2xl text-gray-900 dark:text-white mb-3 relative z-10">
              Unlimited Uploads
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-400 relative z-10 leading-relaxed">
              Drag & drop thousands of photos. Auto-organize by events.
            </p>
          </motion.div>

          {/* Share Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ delay: 0.65 }}
            className="group relative p-8 rounded-3xl bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border border-white/40 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden hover:bg-white/80 dark:hover:bg-gray-900/80"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="text-4xl lg:text-5xl group-hover:scale-110 transition-transform duration-300 mb-6">🔗</div>
            <h3 className="font-black text-xl lg:text-2xl text-gray-900 dark:text-white mb-3 relative z-10">
              Instant Sharing
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-400 relative z-10 leading-relaxed">
              One-click gallery links. QR codes. Password protection.
            </p>
          </motion.div>

          {/* Access Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ delay: 0.7 }}
            className="group relative p-8 rounded-3xl bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border border-white/40 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden hover:bg-white/80 dark:hover:bg-gray-900/80"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="text-4xl lg:text-5xl group-hover:scale-110 transition-transform duration-300 mb-6">🌐</div>
            <h3 className="font-black text-xl lg:text-2xl text-gray-900 dark:text-white mb-3 relative z-10">
              Mobile-First
            </h3>
            <p className="text-base text-gray-600 dark:text-gray-400 relative z-10 leading-relaxed">
              Manage everything from phone. Real-time notifications.
            </p>
          </motion.div>

          {/* Payments Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ delay: 0.75 }}
            className="group relative p-8 rounded-3xl bg-gradient-to-br from-blue-400/10 backdrop-blur-xl border border-emerald-200/50 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 opacity-20" />
            <div className="text-4xl lg:text-5xl group-hover:scale-110 transition-transform duration-300 mb-6 relative z-10">💰</div>
            <h3 className="font-black text-xl lg:text-2xl text-white mb-3 relative z-10 drop-shadow-lg">
              Instant Payouts
            </h3>
            <p className="text-base text-white/90 relative z-10 leading-relaxed drop-shadow-md">
              UPI, Cards, Wallets. Money in minutes, not days.
            </p>
          </motion.div>
        </div>

        {/* 6. TRUST INDICATORS */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 lg:mt-20 text-sm lg:text-base text-gray-500 dark:text-gray-400 px-4 tracking-wide"
        >
          🔒 End-to-end encryption • 📱 Mobile optimized • ⚡ Lightning fast • 🌍 Trusted worldwide
        </motion.p>
      </div>

  );
};

export default Hero;
