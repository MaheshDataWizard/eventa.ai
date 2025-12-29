import React from "react";

const DashboardTabs = ({ activeTab, setActiveTab }) => {
  const tabClass = (tab) =>
    activeTab === tab
      ? "text-black dark:text-white shadow-lg bg-white/80 dark:bg-gray-700/80 border-2 border-black/20 dark:border-white/20"
      : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-700/50 hover:shadow-md transition-all duration-300";

  return (
    <div className="max-w-6xl mx-auto mb-8 px-4">
      {/* Mobile: Vertical Stack */}
      <div className="block md:hidden space-y-2">
        <button 
          className={`w-full py-3 px-4 rounded-xl font-semibold text-sm ${tabClass("events")} block text-left`}
          onClick={() => setActiveTab("events")}
        >
          Events
        </button>
        <button 
          className={`w-full py-3 px-4 rounded-xl font-semibold text-sm ${tabClass("event-settings")} block text-left`}
          onClick={() => setActiveTab("event-settings")}
        >
          Event Settings
        </button>
        <button 
          className={`w-full py-3 px-4 rounded-xl font-semibold text-sm ${tabClass("payments")} block text-left`}
          onClick={() => setActiveTab("payments")}
        >
          Payments
        </button>
        <button 
          className={`w-full py-3 px-4 rounded-xl font-semibold text-sm ${tabClass("settings")} block text-left`}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
      </div>

      {/* Desktop: Horizontal */}
      <div className="hidden md:flex gap-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-1 shadow-xl border border-black/10 dark:border-white/10">
        <button 
          className={`flex-1 py-3 px-4 md:px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${tabClass("events")}`}
          onClick={() => setActiveTab("events")}
        >
          Events
        </button>
        <button 
          className={`flex-1 py-3 px-4 mx-30 md:px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${tabClass("payments")}`}
          onClick={() => setActiveTab("payments")}
        >
          Payments
        </button>
          <button 
          className={`flex-1 py-3 px-4 md:px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${tabClass("event-settings")}`}
          onClick={() => setActiveTab("event-settings")}
        >
          Event Settings
        </button>
        <button 
          className={`flex-1 py-3 px-4 md:px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${tabClass("settings")}`}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
      </div>
    </div>
  );
};

export default DashboardTabs;