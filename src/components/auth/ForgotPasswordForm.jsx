import React from "react";

const ForgotPasswordForm = ({ formData, updateFormData, handlers, resetForm, setMode, setLoginMethod }) => {
  const handleChange = (e) => {
    updateFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handlers.handleSendForgotPasswordOTP();
      }}
    >
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="you@example.com"
        />
      </div>

      <button
        type="submit"
        disabled={handlers.loading}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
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
        className="w-full mt-2 text-gray-600 dark:text-gray-400 hover:underline text-sm"
      >
        Back to login
      </button>
    </form>
  );
};

export default ForgotPasswordForm;