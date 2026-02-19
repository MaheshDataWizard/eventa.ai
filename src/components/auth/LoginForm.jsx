import React from "react";
import toast from "react-hot-toast";

const LoginForm = ({
  loginMethod,
  setLoginMethod,
  formData,
  updateFormData,
  handlers,
  resetForm,
  setMode,
}) => {
  const handleChange = (e) => {
    updateFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Toggle between OTP and Password */}
      <div className="flex justify-center mb-4 gap-2 text-sm">
        <button
          type="button"
          onClick={() => setLoginMethod("otp")}
          className={
            loginMethod === "otp"
              ? "font-semibold underline bg-linear-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent hover:from-indigo-600 hover:to-purple-700 transition-all duration-300"
              : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-200"
          }
        >
          Login with OTP
        </button>
        <span className="text-gray-400 dark:text-gray-500">|</span>
        <button
          type="button"
          onClick={() => setLoginMethod("password")}
          className={
            loginMethod === "password"
              ? "font-semibold underline bg-linear-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent hover:from-indigo-600 hover:to-purple-700 transition-all duration-300"
              : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-200"
          }
        >
          Login with Password
        </button>
      </div>

      {loginMethod === "otp" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handlers.handleSendOTP();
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

          <div className="mt-4 text-center space-y-2">
            <button
              type="button"
              onClick={() => {
                resetForm();
                setMode("signup");
              }}
              className="text-sm text-blue-600 hover:underline"
            >
              Create new account
            </button>
            <br />
            <button
              type="button"
              onClick={() => {
                resetForm();
                setMode("forgot-password");
              }}
              className="text-sm text-gray-600 dark:text-gray-400 hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </form>
      )}

      {loginMethod === "password" && (
        <form onSubmit={handlers.handlePasswordLogin}>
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

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={handlers.loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
          >
            {handlers.loading ? "Logging in..." : "Login"}
          </button>

          <div className="mt-4 text-center space-y-2">
            <button
              type="button"
              onClick={() => {
                resetForm();
                setMode("signup");
              }}
              className="text-sm text-blue-600 hover:underline"
            >
              Create new account
            </button>
            <br />
            <button
              type="button"
              onClick={() => {
                resetForm();
                setMode("forgot-password");
              }}
              className="text-sm text-gray-600 dark:text-gray-400 hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </form>
      )}
    </>
  );
};

export default LoginForm;
