// pages/dashboard/PaymentSettings.jsx
import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../../../context/AppContext";

const PaymentSettings = () => {
  const { backendUrl } = useAppContext();
  const [credentials, setCredentials] = useState({
    phonepeMerchantId: "",
    phonepeSaltKey: "",
    phonepeSaltIndex: "1"
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${backendUrl}/api/photographer/payment-config`, credentials, {
        withCredentials: true
      });
      toast.success("Payment credentials saved!");
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Failed to save payment credentials";
      toast.error(errorMessage);
      console.error("Failed to save", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Payment Settings</h2>
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Configure PhonePe credentials to receive payments from photo downloads.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              PhonePe Merchant ID
            </label>
            <input
              name="phonepeMerchantId"
              value={credentials.phonepeMerchantId}
              onChange={(e) => setCredentials({ ...credentials, phonepeMerchantId: e.target.value })}
              placeholder="PGTESTPAYUAT86"
              className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              PhonePe Salt Key
            </label>
            <input
              type="password"
              name="phonepeSaltKey"
              value={credentials.phonepeSaltKey}
              onChange={(e) => setCredentials({ ...credentials, phonepeSaltKey: e.target.value })}
              placeholder="96434309-7796-489d-8924-ab56988a6076"
              className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <button
              type="submit"
              disabled={loading}
              className="col-span-2 bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-3 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Credentials"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentSettings;
