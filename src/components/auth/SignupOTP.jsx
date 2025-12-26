import toast from "react-hot-toast";

const SignupOTP = ({ formData, updateFormData, handlers, setSignupStep }) => {
  const handleChange = (e) => {
    updateFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleResendOTP = async () => {
    try {
      toast.loading("Resending OTP...", { id: "resend-otp" });
      
      // Trigger the send OTP flow again (you'll need to pass this from parent)
      // This assumes handlers.handleSendSignupOTP exists
      await handlers.handleSendSignupOTP();
      
      toast.success("OTP resent successfully!", { id: "resend-otp" });
    } catch (error) {
      toast.error("Failed to resend OTP");
    }
  };

  const handleBackToForm = () => {
    setSignupStep("form");
  };

  return (
    <form onSubmit={handlers.handleVerifySignupOTP}>
      <div className="space-y-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Enter the OTP sent to <b>{formData.email}</b>
        </p>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Enter OTP
          </label>
          <input
            type="text"
            name="otp"
            value={formData.otp}
            onChange={handleChange}
            maxLength={6}
            required
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-2xl tracking-widest"
            placeholder="000000"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={handlers.loading}
        className="w-full mt-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {handlers.loading ? "Creating Account..." : "Verify OTP & Create Account"}
      </button>

      <button
        type="button"
        onClick={handleResendOTP}
        disabled={handlers.loading}
        className="w-full mt-2 py-2 text-blue-600 hover:underline text-sm"
      >
        Resend OTP
      </button>

      <button
        type="button"
        onClick={handleBackToForm}
        className="w-full mt-2 text-gray-600 dark:text-gray-400 hover:underline text-sm"
      >
        Back to form
      </button>
    </form>
  );
};

export default SignupOTP;