import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAuthHandlers } from "../../hooks/useAuthHandlers";
import LoginForm from "./LoginForm";
import OTPForm from "./OTPForm";
import SignupForm from "./SignupForm";
import ForgotPasswordForm from "./ForgotPasswordForm";
import ResetPasswordForm from "./ResetPasswordForm";
import { useAppContext } from "../../context/AppContext";

const LoginModal = ({ isOpen, onClose }) => {
  const { backendUrl, setUser, navigate } = useAppContext();
  const [mode, setMode] = useState("login"); // login | signup | otp | forgot-password | reset-password
  const [loginMethod, setLoginMethod] = useState("otp"); // otp | password
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handlers = useAuthHandlers({
    backendUrl,
    formData,
    setFormData,
    setUser,
    navigate,
    onClose,
    setMode,
    setLoginMethod,
    loading,
    setLoading,
  });

  const updateFormData = (newData) => {
    setFormData(newData);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      otp: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8 relative"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ✕
          </button>

          {/* Title */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {mode === "login" && "Login"}
              {mode === "signup" && "Create Account"}
              {mode === "otp" && "Enter OTP"}
              {mode === "forgot-password" && "Forgot Password"}
              {mode === "reset-password" && "Reset Password"}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {mode === "login" && "Sign in with OTP or password"}
              {mode === "signup" && "Join as a photographer"}
              {mode === "otp" && "Check your email for OTP"}
              {mode === "forgot-password" && "We'll send you an OTP"}
              {mode === "reset-password" && "Enter OTP and new password"}
            </p>
          </div>

          {/* Render Forms */}
          {mode === "login" && (
            <LoginForm
              loginMethod={loginMethod}
              setLoginMethod={setLoginMethod}
              formData={formData}
              updateFormData={updateFormData}
              handlers={handlers}
              resetForm={resetForm}
              setMode={setMode}
            />
          )}

          {mode === "otp" && (
            <OTPForm
              formData={formData}
              updateFormData={updateFormData}
              handlers={handlers}
              resetForm={resetForm}
              setMode={setMode}
              setLoginMethod={setLoginMethod}
            />
          )}

          {mode === "signup" && (
            <SignupForm
              formData={formData}
              updateFormData={updateFormData}
              handlers={handlers}
              resetForm={resetForm}
              setMode={setMode}
              setLoginMethod={setLoginMethod}
            />
          )}

          {mode === "forgot-password" && (
            <ForgotPasswordForm
              formData={formData}
              updateFormData={updateFormData}
              handlers={handlers}
              resetForm={resetForm}
              setMode={setMode}
              setLoginMethod={setLoginMethod}
            />
          )}

          {mode === "reset-password" && (
            <ResetPasswordForm
              formData={formData}
              updateFormData={updateFormData}
              handlers={handlers}
            />
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoginModal;
