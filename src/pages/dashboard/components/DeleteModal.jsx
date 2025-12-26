import React from "react";
import { motion } from "motion/react";

const DeleteModal = ({
  isOpen,
  step,
  isLoading,
  onClose,
  onSendOTP,
  onVerifyDelete,
  otpValue,
  onOtpChange,
  email,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-sm w-full border-2 border-black dark:border-white shadow-2xl"
      >
        {step === "warning" && (
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-2xl mx-auto mb-6 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
              Delete Profile
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed">
              ⚠️ <strong>Permanently delete</strong> all events, photos &
              earnings.
              <br />
              This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                disabled={isLoading}
                className="flex-1 py-3 px-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={onSendOTP}
                disabled={isLoading}
                className="flex-1 py-3 px-4 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold text-sm shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Send OTP
              </button>
            </div>
          </div>
        )}

        {step === "otp" && (
          <div className="text-center">
            <h2 className="text-xl font-bold text-black dark:text-white mb-3">
              Enter OTP
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-xs mb-6">
              Sent to{" "}
              <span className="font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">
                {email}
              </span>
            </p>

            <div className="mb-6">
              <input
                type="text"
                maxLength={6}
                value={otpValue}
                onChange={(e) => onOtpChange(e.target.value.replace(/\D/g, ""))}
                className="w-28 h-16 mx-auto block px-3 py-3 text-2xl font-mono text-center border-2 border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-800 focus:border-indigo-500 focus:outline-none focus:ring-2 ring-indigo-500/30 shadow-md transition-all"
                placeholder="000000"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                disabled={isLoading}
                className="flex-1 py-3 px-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 font-medium text-sm hover:bg-gray-50 transition-all disabled:opacity-50"
              >
                Back
              </button>
              <button
                onClick={onVerifyDelete}
                disabled={isLoading || otpValue.length !== 6}
                className="flex-1 py-3 px-4 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold text-sm shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default DeleteModal;
