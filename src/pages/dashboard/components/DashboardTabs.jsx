// pages/dashboard/components/DashboardTabs.jsx
import React from "react";

const DashboardTabs = ({ activeTab, setActiveTab }) => {
  const tabClass = (tab) =>
    activeTab === tab
      ? "bg-linear-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
      : "text-gray-700 dark:text-gray-300 hover:text-indigo-600";

  return (
    <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 rounded-xl p-1 shadow-lg mb-8">
      <div className="flex">
        <button className={`flex-1 py-3 px-6 rounded-lg font-semibold ${tabClass("events")}`}
          onClick={() => setActiveTab("events")}>
          Events
        </button>
        <button className={`flex-1 py-3 px-6 rounded-lg font-semibold ${tabClass("payments")}`}
          onClick={() => setActiveTab("payments")}>
          Payments
        </button>
        <button className={`flex-1 py-3 px-6 rounded-lg font-semibold ${tabClass("settings")}`}
          onClick={() => setActiveTab("settings")}>
          Settings
        </button>
      </div>
    </div>
  );
};

export default DashboardTabs;
