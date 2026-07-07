import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../../../context/AppContext";

const SubscriptionPurchase = () => {
  const { backendUrl, user } = useAppContext();
  const [plans, setPlans] = useState([]);
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("phonepe");
  const [loading, setLoading] = useState(true);
  const [isPurchasing, setIsPurchasing] = useState(false);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${backendUrl}/api/plans`);
        if (res.data.success) {
          setPlans(res.data.plans || []);
          if (res.data.plans?.length) {
            setSelectedPlanId(res.data.plans[0]._id);
          }
        }
      } catch (err) {
        console.error("Failed to load plans", err);
        toast.error("Failed to load subscription plans");
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, [backendUrl]);

  const handlePurchase = async () => {
    if (!selectedPlanId) {
      toast.error("Select a plan first");
      return;
    }

    try {
      setIsPurchasing(true);
      const res = await axios.post(
        `${backendUrl}/api/payment/create-subscription`,
        { planId: selectedPlanId, paymentMethod },
        { withCredentials: true }
      );

      if (res.data.success && res.data.redirectUrl) {
        window.location.href = res.data.redirectUrl;
        return;
      }

      toast.error(res.data.message || "Failed to create subscription payment");
    } catch (err) {
      console.error("Subscription purchase failed", err);
      toast.error(err.response?.data?.message || "Failed to start subscription payment");
    } finally {
      setIsPurchasing(false);
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/20 dark:border-gray-700/50"
      >
        <div className="flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-blue-400/50 border-t-blue-400 rounded-full animate-spin"></div>
        </div>
      </motion.div>
    );
  }

  if (!user) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/20 dark:border-gray-700/50 text-center"
      >
        <div className="w-20 h-20 mx-auto mb-6 bg-orange-100 dark:bg-orange-900/50 rounded-2xl flex items-center justify-center text-3xl">
          ⚠️
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Please log in</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          Sign in to purchase a photographer subscription.
        </p>
      </motion.div>
    );
  }

  const activePlans = plans.filter((plan) => plan.isActive);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto mb-8 bg-white/90 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl p-8 lg:p-12 shadow-2xl border border-white/20 dark:border-gray-700/50"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
          Photographer subscription
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
          Choose a plan and pay securely using PhonePe. Your subscription will automatically activate after successful checkout.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          {activePlans.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gray-300 dark:border-gray-700/60 p-8 bg-gray-50 dark:bg-gray-900/60 text-center">
              <p className="text-gray-600 dark:text-gray-400">No active subscription plans available right now.</p>
            </div>
          ) : (
            activePlans.map((plan) => {
              const isSelected = plan._id === selectedPlanId;
              return (
                <button
                  key={plan._id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan._id)}
                  className={`w-full text-left rounded-3xl border p-6 transition-all duration-300 ${
                    isSelected
                      ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950/30 shadow-lg"
                      : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/70 hover:border-indigo-300 hover:bg-indigo-50/50 dark:hover:bg-gray-800/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{plan.name}</h3>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{plan.description || "Professional tools for photographers."}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-gray-900 dark:text-white">₹{(plan.priceCents / 100).toFixed(0)}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">per month</p>
                    </div>
                  </div>
                  {plan.features && (
                    <div className="mt-6 grid gap-2 text-sm text-gray-700 dark:text-gray-300">
                      {plan.features.storageBytes ? (
                        <p>{Math.round(plan.features.storageBytes / (1024 * 1024 * 1024)) || 0} GB storage</p>
                      ) : null}
                      {plan.features.dailyUploadLimit ? (
                        <p>{plan.features.dailyUploadLimit} uploads / day</p>
                      ) : null}
                      {plan.features.galleryLimit ? (
                        <p>{plan.features.galleryLimit} galleries</p>
                      ) : null}
                      {plan.features.downloadEnabled ? <p>Download enabled</p> : <p>Download disabled</p>}
                    </div>
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="rounded-3xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-950/70 p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Checkout</h3>

          <div className="space-y-4">
            <div className="rounded-3xl bg-white dark:bg-gray-900/80 p-4 border border-gray-200 dark:border-gray-700">
              <h4 className="text-sm uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 font-semibold mb-2">Selected plan</h4>
              {selectedPlanId ? (
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{plans.find((plan) => plan._id === selectedPlanId)?.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    ₹{(plans.find((plan) => plan._id === selectedPlanId)?.priceCents / 100).toFixed(0)} / month
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">Pick a plan to continue.</p>
              )}
            </div>

            <div className="rounded-3xl bg-white dark:bg-gray-900/80 p-4 border border-gray-200 dark:border-gray-700">
              <h4 className="text-sm uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 font-semibold mb-2">Payment method</h4>
              <div className="grid gap-3">
                <label className="cursor-pointer rounded-2xl border p-3 flex items-center gap-3 text-sm transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50/50 dark:hover:bg-gray-800/60">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="phonepe"
                    checked={paymentMethod === "phonepe"}
                    onChange={() => setPaymentMethod("phonepe")}
                    className="h-4 w-4 text-indigo-600"
                  />
                  <span>PhonePe</span>
                </label>
                <label className="cursor-pointer rounded-2xl border p-3 flex items-center gap-3 text-sm transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50/50 dark:hover:bg-gray-800/60">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="gpay"
                    checked={paymentMethod === "gpay"}
                    onChange={() => setPaymentMethod("gpay")}
                    className="h-4 w-4 text-indigo-600"
                  />
                  <span>Google Pay</span>
                </label>
              </div>
            </div>

            <div className="rounded-3xl bg-white dark:bg-gray-900/80 p-4 border border-gray-200 dark:border-gray-700">
              <h4 className="text-sm uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 font-semibold mb-2">Summary</h4>
              <div className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300">
                <span>Plan price</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  ₹{selectedPlanId ? (plans.find((plan) => plan._id === selectedPlanId)?.priceCents / 100).toFixed(0) : "0"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300">
                <span>Billing cycle</span>
                <span>Monthly</span>
              </div>
            </div>

            <button
              onClick={handlePurchase}
              disabled={!selectedPlanId || isPurchasing}
              className="w-full rounded-3xl bg-indigo-600 text-white font-semibold py-4 text-sm shadow-xl shadow-indigo-500/20 hover:bg-indigo-700 transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPurchasing ? "Processing..." : "Buy subscription"}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SubscriptionPurchase;
