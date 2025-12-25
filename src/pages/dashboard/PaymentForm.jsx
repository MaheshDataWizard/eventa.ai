// PaymentForm.jsx
import React, { useState } from "react";
import toast from "react-hot-toast";

const PaymentForm = ({ amount, onSuccess }) => {
  const [method, setMethod] = useState("gpay");
  const [name, setName] = useState("");
  const [upiId, setUpiId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: integrate real GPay / PhonePe / backend here.
    // For now, just simulate success and call onSuccess.
    if (!name || !upiId) {
      toast.error("Please fill all details");
      return;
    }

    toast.success(`Payment of ₹${amount} via ${method.toUpperCase()} simulated!`);
    onSuccess(); // tell parent that payment is done
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-4 rounded-xl shadow bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700"
    >
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        Complete Payment
      </h2>

      <div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
          Amount
        </p>
        <div className="font-medium text-gray-900 dark:text-gray-100">
          ₹{amount}
        </div>
      </div>

      <div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
          Name
        </p>
        <input
          className="w-full border border-gray-300 dark:border-gray-600 rounded p-2
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                     outline-indigo-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          required
        />
      </div>

      <div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
          UPI ID / Phone
        </p>
        <input
          className="w-full border border-gray-300 dark:border-gray-600 rounded p-2
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                     outline-indigo-500"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
          placeholder="yourupi@okaxis or phone"
          required
        />
      </div>

      <div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
          Payment method
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            className={`flex-1 py-2 rounded border text-sm font-medium
              ${
                method === "gpay"
                  ? "bg-indigo-500 text-white border-indigo-500"
                  : "bg-transparent text-gray-800 dark:text-gray-200 border-gray-400"
              }`}
            onClick={() => setMethod("gpay")}
          >
            GPay
          </button>
          <button
            type="button"
            className={`flex-1 py-2 rounded border text-sm font-medium
              ${
                method === "phonepe"
                  ? "bg-indigo-500 text-white border-indigo-500"
                  : "bg-transparent text-gray-800 dark:text-gray-200 border-gray-400"
              }`}
            onClick={() => setMethod("phonepe")}
          >
            PhonePe
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="mt-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-2 rounded"
      >
        Pay & Download
      </button>
    </form>
  );
};

export default PaymentForm;
