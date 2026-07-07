import React from "react";

const DashboardTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: "events", label: "Events" },
    { id: "event-settings", label: "Event Settings" },
    { id: "payments", label: "Earnings" },
    { id: "subscriptions", label: "Subscriptions" },
    { id: "settings", label: "Payment Config" },
  ];

  const tabClass = (tabId) =>
    activeTab === tabId
      ? "text-black dark:text-white shadow-lg bg-white/80 dark:bg-gray-700/80 border-2 border-black/20 dark:border-white/20 relative z-10"
      : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-700/50 hover:shadow-md hover:border-black/30 dark:hover:border-white/30 transition-all duration-300 relative z-0";

  return (
    <div className="w-full max-w-6xl mx-auto mb-12 px-4 sm:px-6 lg:px-0">
      {/* ✅ MOBILE: Perfectly centered (unchanged) */}
      <div className="block sm:hidden space-y-3">
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <button
              className={`w-full py-4 px-6 rounded-2xl font-semibold text-base shadow-md ${tabClass("events")}`}
              onClick={() => setActiveTab("events")}
            >
              Events
            </button>
            <button
              className={`w-full py-4 px-6 rounded-2xl font-semibold text-base mt-3 shadow-md ${tabClass("event-settings")}`}
              onClick={() => setActiveTab("event-settings")}
            >
              Event Settings
            </button>
          </div>
        </div>
        
        <div className="flex justify-center mt-6">
          <div className="w-full max-w-md">
            <button
              className={`w-full py-4 px-6 rounded-2xl font-semibold text-base shadow-md ${tabClass("payments")}`}
              onClick={() => setActiveTab("payments")}
            >
              Payments
            </button>
            <button
              className={`w-full py-4 px-6 rounded-2xl font-semibold text-base mt-3 shadow-md ${tabClass("settings")}`}
              onClick={() => setActiveTab("settings")}
            >
              Payment Config
            </button>
          </div>
        </div>
      </div>

      {/* ✅ DESKTOP: EXACT SCREENSHOT LAYOUT */}
      <div className="hidden sm:block">
        <div className="relative">
          {/* Background container - Matches screenshot */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-100/50 to-gray-200/50 dark:from-gray-800/50 dark:to-gray-900/50 backdrop-blur-sm rounded-2xl -z-10 shadow-2xl" />
          
          <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md rounded-3xl p-1.5 shadow-2xl border border-gray-200/50 dark:border-gray-700/50 relative z-0">
            <div className="flex items-stretch gap-1.5">
              {tabs.map((tab, index) => (
                <React.Fragment key={tab.id}>
                  <button
                    className={`flex-1 py-4 px-4 lg:px-6 xl:px-8 rounded-2xl font-bold text-sm lg:text-base xl:text-lg shadow-md transition-all duration-300 flex items-center justify-center min-h-[56px] ${tabClass(tab.id)} hover:-translate-y-px`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                  {index < tabs.length - 1 && (
                    <div className="w-px bg-gradient-to-b from-gray-300 to-transparent dark:from-gray-600 self-stretch shadow-sm" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardTabs;
