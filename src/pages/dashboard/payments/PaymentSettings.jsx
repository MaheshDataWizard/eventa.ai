import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../../../context/AppContext";

const PaymentSettings = () => {
  const { backendUrl } = useAppContext();

  /* ------------------ STATES ------------------ */
  const [credentials, setCredentials] = useState({
    phonepeMerchantId: "",
    phonepeSaltKey: "",
    phonepeSaltIndex: "1",
  });

  const [existingConfig, setExistingConfig] = useState(null);
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [loading, setLoading] = useState(false);

  const [isEditMode, setIsEditMode] = useState(false);
  const [pendingPayload, setPendingPayload] = useState(null);

  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [updating, setUpdating] = useState(false);

  const [showActivationNotification, setShowActivationNotification] =
    useState(false);

  const activationTimerRef = useRef(null);

  /* ------------------ FETCH CONFIG ------------------ */
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/payment/payment-config`,
          { withCredentials: true }
        );

        if (res.data?.config) {
          setExistingConfig(res.data.config);
          setCredentials({
            phonepeMerchantId: res.data.config.phonepeMerchantId || "",
            phonepeSaltKey: "",
            phonepeSaltIndex: res.data.config.phonepeSaltIndex || "1",
          });

          if (res.data.config.isActive) {
            setShowActivationNotification(true);
            activationTimerRef.current = setTimeout(() => {
              setShowActivationNotification(false);
            }, 10000);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingConfig(false);
      }
    };

    fetchConfig();

    return () => {
      if (activationTimerRef.current) {
        clearTimeout(activationTimerRef.current);
      }
    };
  }, [backendUrl]);

  /* ------------------ HANDLERS ------------------ */
  const handleChange = (e) => {
    setCredentials((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  /* -------- FIRST TIME ACTIVATE -------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (showOtpModal) return;

    if (!credentials.phonepeMerchantId || !credentials.phonepeSaltKey) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      setPendingPayload(credentials);

      await axios.post(
        `${backendUrl}/api/payment/payment-config/otp/send`,
        {},
        { withCredentials: true }
      );

      toast.success("OTP sent to your registered email");
      setShowOtpModal(true);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  /* -------- UPDATE CLICK -------- */
  const handleUpdateClick = () => {
    if (showOtpModal || updating) return;

    setIsEditMode(true);
    setCredentials({
      phonepeMerchantId: "",
      phonepeSaltKey: "",
      phonepeSaltIndex: "1",
    });
  };

  /* -------- CANCEL UPDATE -------- */
  const handleCancelUpdate = () => {
    setIsEditMode(false);
    setPendingPayload(null);

    if (existingConfig) {
      setCredentials({
        phonepeMerchantId: existingConfig.phonepeMerchantId,
        phonepeSaltKey: "",
        phonepeSaltIndex: existingConfig.phonepeSaltIndex || "1",
      });
    }
  };

  /* -------- SAVE & VERIFY UPDATE -------- */
  const handleSaveAndVerify = async () => {
    if (updating || showOtpModal) return;

    if (!credentials.phonepeMerchantId || !credentials.phonepeSaltKey) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setUpdating(true);
      setPendingPayload(credentials);

      await axios.post(
        `${backendUrl}/api/payment/payment-config/otp/send`,
        {},
        { withCredentials: true }
      );

      toast.success("OTP sent to your registered email");
      setShowOtpModal(true);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setUpdating(false);
    }
  };

  /* -------- VERIFY OTP & SAVE -------- */
  const handleVerifyOtp = async () => {
    if (otp.length !== 6) return;

    if (!pendingPayload) {
      toast.error("Session expired. Please try again.");
      setShowOtpModal(false);
      setOtp("");
      return;
    }

    try {
      setUpdating(true);

      const res = await axios.post(
        `${backendUrl}/api/payment/payment-config/otp/verify`,
        { otp, ...pendingPayload },
        { withCredentials: true }
      );

      const savedConfig = {
        ...res.data.config,
        isActive: true,
      };

      setExistingConfig(savedConfig);
      setCredentials({
        phonepeMerchantId: savedConfig.phonepeMerchantId,
        phonepeSaltKey: "",
        phonepeSaltIndex: savedConfig.phonepeSaltIndex || "1",
      });

      setIsEditMode(false);
      setShowOtpModal(false);
      setOtp("");
      setPendingPayload(null);

      setShowActivationNotification(true);
      activationTimerRef.current = setTimeout(() => {
        setShowActivationNotification(false);
      }, 10000);

      toast.success("Payout details verified and saved");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP");
    } finally {
      setUpdating(false);
    }
  };

  const hasConfig = !!existingConfig;
  const isReadOnly = hasConfig && !isEditMode;

  /* ------------------ UI (UNCHANGED) ------------------ */
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto mb-8 bg-linear-to-br from-white/90 via-white/70 to-slate-50/80 dark:from-gray-900/90 dark:via-gray-800/70 dark:to-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl border border-white/40 dark:border-slate-500/30"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20 dark:border-slate-500/30">
          <div>
            <h2 className="text-xl font-bold bg-linear-to-r from-gray-900 to-gray-700 dark:from-slate-200 dark:to-slate-100 bg-clip-text text-transparent">
              {hasConfig ? "Payouts Active" : "Secure Payouts"}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium tracking-wide">
              {hasConfig ? "PhonePe details saved" : "PhonePe Integration"}
            </p>
          </div>
        </div>

        {loadingConfig ? (
          <p className="text-xs text-center text-gray-500 dark:text-gray-400">
            Loading payout settings...
          </p>
        ) : (
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Merchant ID */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="group"
            >
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full group-hover:scale-125 transition-transform" />
                Merchant ID
              </label>
              <input
                name="phonepeMerchantId"
                value={credentials.phonepeMerchantId}
                onChange={handleChange}
                disabled={isReadOnly}
                placeholder={isReadOnly ? credentials.phonepeMerchantId : "PGTESTPAYUAT86"}
                className="w-full p-3 rounded-xl bg-white/80 dark:bg-gray-800/60 dark:text-white backdrop-blur-sm border border-gray-200/60 dark:border-slate-500/40 hover:border-slate-400/70 focus:ring-2 focus:ring-slate-500/50 focus:border-slate-500 text-sm shadow-sm hover:shadow-md transition-all duration-300 disabled:bg-slate-100/50 dark:disabled:bg-slate-800/50 disabled:cursor-not-allowed"
                required
              />
            </motion.div>

            {/* Salt Key */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="group relative"
            >
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full group-hover:scale-125 transition-transform" />
                Secret Key
              </label>
              <input
                type="password"
                name="phonepeSaltKey"
                value={credentials.phonepeSaltKey}
                onChange={handleChange}
                disabled={isReadOnly}
                placeholder={isReadOnly ? "••••••••••••" : "Your secret salt key"}
                className="w-full p-3 rounded-xl bg-white/80 dark:bg-gray-800/60 dark:text-white backdrop-blur-sm border border-gray-200/60 dark:border-slate-500/40 hover:border-slate-400/70 focus:ring-2 focus:ring-slate-500/50 focus:border-slate-500 text-sm shadow-sm hover:shadow-md transition-all duration-300 pr-10 disabled:bg-slate-100/50 dark:disabled:bg-slate-800/50 disabled:cursor-not-allowed"
                required={!isReadOnly}
              />
              <div className="absolute right-3 top-9 text-xs text-gray-400 group-hover:text-slate-500 transition-colors">🔐</div>
            </motion.div>

            {/* Action Buttons */}
            {!hasConfig ? (
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-linear-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-bold py-3 px-6 rounded-xl shadow-xl hover:shadow-2xl border-0 text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    <span>🔒</span>
                    Activate Payouts
                  </>
                )}
              </motion.button>
            ) : !isEditMode ? (
              <motion.button
                type="button"
                onClick={handleUpdateClick}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-slate-700 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-xl text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all duration-300"
              >
                <span>✏️</span>
                Update Credentials
              </motion.button>
            ) : (
              <div className="flex gap-3 pt-2">
                <motion.button
                  type="button"
                  onClick={handleCancelUpdate}
                  disabled={updating}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-slate-400 hover:bg-slate-500 text-white font-semibold py-3 px-4 rounded-xl shadow-md hover:shadow-xl text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleSaveAndVerify}
                  disabled={updating || !credentials.phonepeMerchantId || !credentials.phonepeSaltKey}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-slate-700 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl shadow-xl hover:shadow-2xl text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {updating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      <span>🔒</span>
                      Save & Verify
                    </>
                  )}
                </motion.button>
              </div>
            )}
          </form>
        )}

        {/* ✅ INLINE ACTIVATION NOTIFICATION (like PhotoCard) */}
        {showActivationNotification && (
          <div className="mt-4 p-3 bg-linear-to-r from-emerald-50/80 to-green-50/80 dark:from-emerald-900/30 dark:to-green-900/30 border border-emerald-200/50 dark:border-emerald-800/50 rounded-xl backdrop-blur-sm text-center">
            <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300 leading-tight mb-1">
              ✅ Payouts Activated!
            </p>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium animate-pulse">
              PhonePe payouts are now active
            </p>
          </div>
        )}

        {/* Trust Badge */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4 pt-3 border-t border-gray-100/50 dark:border-gray-700/50"
        >
          Your credentials are encrypted with bank-grade security
        </motion.p>
      </motion.div>

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-sm bg-linear-to-br from-white via-slate-50 to-slate-100 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900 rounded-2xl p-5 shadow-2xl border border-white/40 dark:border-slate-600/40"
          >
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1">
              Secure Verification
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
              Enter the 6-digit code sent to your registered email.
            </p>

            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/[^0-9]/g, ""))
              }
              className="w-full tracking-[0.4em] text-center text-lg font-mono p-3 rounded-xl bg-white/90 dark:bg-gray-800/70 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-slate-500/60 focus:border-slate-500 outline-none"
              placeholder="••••••"
            />

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowOtpModal(false);
                  setOtp("");
                }}
                className="flex-1 text-xs py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleVerifyOtp}
                disabled={updating || otp.length !== 6}
                className="flex-1 text-xs py-2.5 rounded-lg bg-slate-700 hover:bg-slate-800 text-white font-semibold disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {updating ? "Verifying..." : "Verify & Save"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default PaymentSettings;
