import { motion, AnimatePresence } from 'framer-motion';

const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-white/90 via-slate-50/90 to-blue-50/90 dark:from-gray-900/95 dark:via-slate-900/95 dark:to-indigo-950/95 z-50 overflow-hidden backdrop-blur-xl">
      {/* Animated Glassmorphism Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-slate-400/10 via-indigo-400/10 to-blue-400/10 dark:from-slate-500/20 dark:via-indigo-500/20 dark:to-blue-500/20 rounded-full blur-3xl backdrop-blur-2xl border border-white/20 dark:border-slate-800/50"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-slate-400/10 via-blue-400/10 to-indigo-400/10 dark:from-slate-500/20 dark:via-blue-500/20 dark:to-indigo-500/20 rounded-full blur-3xl backdrop-blur-2xl border border-white/20 dark:border-slate-800/50"
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, -180],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Main Loader Container - Glassmorphism */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="relative flex flex-col items-center gap-8 p-8 lg:p-12 max-w-md mx-auto text-center bg-white/60 dark:bg-slate-800/60 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/40 dark:border-slate-700/50 hover:shadow-3xl transition-all duration-500"
      >
        {/* Dynamic Taglines */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="space-y-2"
        >
          <motion.p
            key="loading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="text-sm lg:text-base font-medium text-slate-600 dark:text-slate-400 tracking-wide uppercase"
          >
            Initializing Experience...
          </motion.p>
          
          {/* Rotating Taglines */}
          <AnimatePresence mode="wait">
            <motion.p
              key={Math.floor(Date.now() / 3000) % taglines.length}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="text-xs lg:text-sm font-light text-slate-500 dark:text-slate-500 italic tracking-widest opacity-80"
            >
              {taglines[Math.floor(Date.now() / 3000) % taglines.length]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Modern Glassmorphism Spinner */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="relative isolate"
        >
          {/* Glass Outer Ring */}
          <div className="w-28 h-28 lg:w-36 lg:h-36 border-4 border-slate-200/40 dark:border-slate-700/50 bg-white/20 dark:bg-slate-800/30 backdrop-blur-xl rounded-full shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-400/20 via-indigo-400/20 to-blue-400/20 -skew-x-12 animate-pulse" />
          </div>
          
          {/* Orbiting Dots - Calm Colors */}
          <motion.div
            animate={{
              rotate: [0, -360],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute inset-0 w-28 h-28 lg:w-36 lg:h-36"
          >
            <div className="absolute -top-2 -right-2 w-3 h-3 lg:w-4 lg:h-4 bg-gradient-to-r from-slate-400/80 to-indigo-500/80 rounded-full shadow-lg backdrop-blur-sm border border-white/60" />
            <div className="absolute -bottom-2 -left-2 w-3 h-3 lg:w-4 lg:h-4 bg-gradient-to-r from-indigo-400/80 to-blue-500/80 rounded-full shadow-lg backdrop-blur-sm border border-white/60" />
            <div className="absolute top-1/2 -translate-y-1/2 left-2 w-2 h-2 lg:w-2.5 lg:h-2.5 bg-gradient-to-r from-blue-400/80 to-slate-600/80 rounded-full shadow-md backdrop-blur-sm border border-white/60" />
          </motion.div>

          {/* Glowing Core - Calm Colors */}
 {/* Glowing Core - Payments Section Colors */}
<motion.div
  animate={{
    scale: [1, 1.15, 1],
    boxShadow: [
      '0 0 20px rgba(34, 197, 94, 0.6)',   // emerald glow
      '0 0 40px rgba(34, 197, 94, 0.8)',   // stronger emerald
      '0 0 20px rgba(34, 197, 94, 0.6)'
    ]
  }}
  transition={{
    duration: 2,
    repeat: Infinity,
    ease: 'easeInOut'
  }}
  className="absolute inset-6 lg:inset-8 w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 rounded-2xl shadow-2xl border-2 border-white/50 backdrop-blur-xl flex items-center justify-center"
>
  <motion.div
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ duration: 1.5, repeat: Infinity }}
    className="w-2 h-2 lg:w-3 lg:h-3 bg-white rounded-full shadow-md"
  />
</motion.div>



        </motion.div>

        {/* Primary Loading Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-lg lg:text-xl lg:text-2xl font-black bg-gradient-to-r from-slate-800 via-slate-900 to-indigo-900 dark:from-slate-200 dark:via-slate-100 dark:to-indigo-300 bg-clip-text text-transparent tracking-tight"
        >
          eventa.ai
        </motion.p>

        {/* Micro Progress Dots - Calm Colors */}
        <div className="flex gap-1.5 pt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: [0.6, 1.2, 0.6],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.15
              }}
              className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-gradient-to-t from-slate-400/70 via-indigo-500/70 to-blue-500/70 rounded-full shadow-sm backdrop-blur-sm border border-white/60"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

// Dynamic taglines for universal use
const taglines = [
  "Loading modules...",
  "Syncing data...",
  "Optimizing performance...",
  "Preparing interface...",
  "Connecting services...",
  "Rendering pixels...",
  "Caching assets...",
  "Finalizing setup..."
];

export default FullPageLoader;
