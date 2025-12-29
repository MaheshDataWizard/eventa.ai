import React, { useMemo } from "react";

const DashboardStorage = ({ events }) => {
  console.log(events);
  
  // Total storage in GB (sum totalEventSize directly since it's already in GB)
  const totalGB = useMemo(() => {
    return events.reduce((sum, e) => sum + (e.totalEventSize || 0), 0);
  }, [events]);

  return (
    <div className="max-w-6xl mx-auto px-4 mb-10">
      {/* Header with total storage */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-black dark:text-white">
          Storage Usage
        </h2>
        <div className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm md:text-base font-semibold shadow-md">
          Total Used: {totalGB.toFixed(2)} GB
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-black/10 dark:border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Event Id</th>
                <th className="px-4 py-3 font-semibold">Event Name</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Total Photos</th>
                <th className="px-4 py-3 font-semibold text-right">
                  Storage (GB)
                </th>
              </tr>
            </thead>
            <tbody>
              {events.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-6 text-center text-gray-500 dark:text-gray-400"
                  >
                    No events found.
                  </td>
                </tr>
              )}

              {events.map((event) => (
                <tr
                  key={event._id || event.id}
                  className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50/80 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <td className="px-4 py-3 text-black dark:text-white">
                    {event._id?.slice(-6) || event.eventId || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-black dark:text-white">
                    {event.eventName || "Untitled Event"}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                    {event.eventDate
                      ? new Date(event.eventDate).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="px-4 py-3 text-black dark:text-white font-semibold">
                    {event.photosCount || 0}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-semibold">
                    {(event.totalEventSize || 0).toFixed(2)} GB
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardStorage;
