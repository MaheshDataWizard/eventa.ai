import React, { useMemo, useEffect } from "react";
import { useAppContext } from "../../../context/AppContext";

const EventSettings = ({ events }) => {
  const { toggleEventPrivacy, eventsLoading } = useAppContext();

  // Total storage in GB
  const totalGB = useMemo(() => {
    return events.reduce((sum, e) => sum + (e.totalEventSize || 0), 0);
  }, [events]);

  // ✅ Pure global toggle - NO local state needed!
  const handleToggleVisibility = (event) => {
    const eventId = event._id || event.id;
    toggleEventPrivacy(eventId, event.isPublic);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 mb-10">
      {/* Header - unchanged */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-black dark:text-white">
          Storage Usage
        </h2>
        <div className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm md:text-base font-semibold shadow-md">
          Total Used: {totalGB.toFixed(2)} GB
        </div>
      </div>

      {/* Table - unchanged UI */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-black/10 dark:border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            {/* thead unchanged */}
            <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Event No</th>
                <th className="px-4 py-3 font-semibold">Event Name</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Share Code</th>
                <th className="px-4 py-3 font-semibold">Total Photos</th>
                <th className="px-4 py-3 font-semibold text-right">Storage (GB)</th>
                <th className="px-4 py-3 font-semibold text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {events.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                    No events found.
                  </td>
                </tr>
              )}

              {events.map((event, index) => {
                const eventId = event._id || event.id;

                return (
                  <tr key={eventId} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50/80 dark:hover:bg-gray-700/50 transition-colors">
                    {/* All cells unchanged except Action */}
                    <td className="px-4 py-3 text-black dark:text-white">{index+1}</td>
                    <td className="px-4 py-3 text-black dark:text-white">{event.eventName || "Untitled Event"}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                      {event.eventDate ? new Date(event.eventDate).toLocaleDateString() : "-"}
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{event.shareCode}</td>
                    <td className="px-4 py-3 text-black dark:text-white font-semibold">{event.photosCount || 0}</td>
                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-semibold">
                      {(event.totalEventSize || 0).toFixed(2)} GB
                    </td>

                    {/* ✅ Pure Global Toggle */}
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleToggleVisibility(event)}
                        disabled={eventsLoading}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold text-white disabled:opacity-50 transition-all ${
                          event.isPublic
                            ? "bg-orange-500 hover:bg-orange-600"
                            : "bg-green-500 hover:bg-green-600"
                        }`}
                      >
                        {eventsLoading ? "..." : event.isPublic ? "Make Private" : "Make Public"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EventSettings;
