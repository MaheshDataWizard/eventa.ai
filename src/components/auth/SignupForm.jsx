import React, { useState, useEffect } from "react";
import SignupOTP from "./SignupOTP";
import toast from "react-hot-toast";

const SignupForm = ({
  formData,
  updateFormData,
  handlers,
  resetForm,
  setMode,
  setLoginMethod,
}) => {
  const [signupStep, setSignupStep] = useState("form"); // "form" | "otp"
  const [isValid, setIsValid] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateFormData({ ...formData, [name]: value });
  };

  // Password strength only
  const getPasswordStrength = (password) => {
    if (!password) return 0;
    if (password.length < 6) return 0;
    if (password.length >= 8 && /[A-Z]/.test(password) && /\d/.test(password))
      return 3;
    if (
      password.length >= 6 &&
      (password.length >= 8 || /[A-Z]/.test(password) || /\d/.test(password))
    )
      return 2;
    return 1;
  };

  // Enable button only when password is valid and matches confirmPassword
  useEffect(() => {
    if (signupStep === "form") {
      const ok =
        formData.password &&
        formData.password.length >= 6 &&
        formData.password === formData.confirmPassword;
      setIsValid(ok);
    }
  }, [formData.password, formData.confirmPassword, signupStep]);

  const handleSendOTP = async (e) => {
    e.preventDefault();

    if (!formData.password || formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (getPasswordStrength(formData.password) < 2) {
      toast.error("Password should be 8+ chars OR contain uppercase/digits");
      return;
    }

    await handlers.handleSendSignupOTP(e);
    setSignupStep("otp");
  };

  const passwordStrength = getPasswordStrength(formData.password);

  if (signupStep === "otp") {
    return (
      <SignupOTP
        formData={formData}
        updateFormData={updateFormData}
        handlers={handlers}
        setSignupStep={setSignupStep}
      />
    );
  }

  return (
    <form onSubmit={handleSendOTP}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="+91 9876543210"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="••••••••"
          />

          {formData.password && (
            <div className="mt-1 h-4 flex items-center">
              <div className="w-16 h-1 rounded-full overflow-hidden flex">
                <div
                  className={`h-full transition-all duration-300 ${
                    passwordStrength >= 3
                      ? "bg-green-500"
                      : passwordStrength >= 2
                      ? "bg-yellow-500"
                      : passwordStrength >= 1
                      ? "bg-orange-500"
                      : "bg-gray-300"
                  }`}
                  style={{ width: `${Math.min(passwordStrength * 33, 100)}%` }}
                />
              </div>
              <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                {passwordStrength >= 3
                  ? "Strong"
                  : passwordStrength >= 2
                  ? "Good"
                  : passwordStrength >= 1
                  ? "Weak"
                  : ""}
              </span>
            </div>
          )}
        </div>

        {/* Confirm Password (same UI style) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            minLength={6}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="••••••••"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={handlers.loading || !isValid}
        className="w-full mt-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {handlers.loading ? "Sending..." : "Send OTP"}
      </button>

      <button
        type="button"
        onClick={() => {
          resetForm();
          setMode("login");
          setLoginMethod("password");
        }}
        className="w-full mt-2 text-blue-600 hover:underline text-sm"
        disabled={handlers.loading}
      >
        Already have an account? Login
      </button>
    </form>
  );
};

export default SignupForm;