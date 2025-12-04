import React from "react";
import { motion } from "motion/react";

const PaymentsSection = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto bg-white dark:bg-gray-800 rounded-2xl p-10 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4">Payment History</h2>
      <p className="text-gray-500">Coming soon...</p>
    </motion.div>
  );
};

export default PaymentsSection;
