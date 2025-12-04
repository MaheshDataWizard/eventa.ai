// pages/dashboard/components/StatsCards.jsx
import React from "react";

const StatsCards = ({ events }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
        <h3 className="text-lg font-semibold">Total Events</h3>
        <p className="text-3xl font-bold text-indigo-600 mt-2">{events.length}</p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
        <h3 className="text-lg font-semibold">Public Galleries</h3>
        <p className="text-3xl font-bold text-green-600 mt-2">
          {events.filter(e => e.isPublic).length}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
        <h3 className="text-lg font-semibold">Earnings</h3>
        <p className="text-3xl font-bold text-purple-600 mt-2">₹0</p>
        <p className="text-sm text-gray-500 mt-1">Configure payments</p>
      </div>

    </div>
  );
};

export default StatsCards;
