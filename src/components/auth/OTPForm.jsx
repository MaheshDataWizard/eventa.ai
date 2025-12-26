import React from "react";

const OTPForm = ({ formData, updateFormData, handlers, resetForm, setMode, setLoginMethod }) => {
  const handleChange = (e) => {
    updateFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handlers.handleVerifyOTP}>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Enter OTP
        </label>
        <input
          type="text"
          name="otp"
          value={formData.otp}
          onChange={handleChange}
          required
          maxLength={6}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-2xl tracking-widest"
          placeholder="000000"
        />
      </div>

      <button
        type="submit"
        disabled={handlers.loading}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
      >
        {handlers.loading ? "Verifying..." : "Verify OTP"}
      </button>

      <button
        type="button"
        onClick={handlers.handleSendOTP}
        className="w-full mt-2 py-2 text-blue-600 hover:underline text-sm"
      >
        Resend OTP
      </button>

      <button
        type="button"
        onClick={() => {
          resetForm();
          setMode("login");
          setLoginMethod("otp");
        }}
        className="w-full mt-2 text-gray-600 dark:text-gray-400 hover:underline text-sm"
      >
        Back to login
      </button>
    </form>
  );
};

export default OTPForm;
