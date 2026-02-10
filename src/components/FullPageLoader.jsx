import React from 'react';

const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-white/90 to-blue-50/80 dark:from-gray-900/95 dark:to-indigo-950/95 z-50">
      <div className="flex flex-col items-center gap-6 p-6 max-w-sm mx-auto text-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 border-4 border-primary/30 rounded-full animate-spin border-t-primary" />
          <div className="text-lg font-bold text-slate-800 dark:text-slate-100">eventa.ai</div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300">Loading gallery…</p>

        <div className="mt-2 p-3 bg-linear-to-r from-red-50/80 to-orange-50/80 dark:from-red-900/20 dark:to-orange-900/20 border border-red-200/40 dark:border-red-800/40 rounded-lg text-center">
          <p className="text-sm font-semibold text-red-700 dark:text-red-300">💡 Select photos → Pay ₹10 each → Download instantly!</p>
          <p className="text-xs text-red-600 dark:text-red-400 mt-1">Click photo to select/deselect</p>
        </div>
      </div>
    </div>
  );
};

export default FullPageLoader;
