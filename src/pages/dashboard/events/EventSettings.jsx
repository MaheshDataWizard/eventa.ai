import React, { useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAppContext } from "../../../context/AppContext";

const EventSettings = ({ events }) => {
  const { backendUrl } = useAppContext();

  // Local copy for optimistic updates
  const [localEvents, setLocalEvents] = useState(events);
  const [togglingId, setTogglingId] = useState(null);
  // Sync when events prop changes
  React.useEffect(() => {
    setLocalEvents(events);
  }, [events]);

  // Total storage in GB
  const totalGB = useMemo(() => {
    return localEvents.reduce((sum, e) => sum + (e.totalEventSize || 0), 0);
  }, [localEvents]);

  // ✅ Toggle visibility (copied logic from EventCard)
  const handleToggleVisibility = async (event) => {
    const eventId = event._id || event.id;
    const newIsPublic = !event.isPublic;

    // Optimistic UI update
    setLocalEvents((prev) =>
      prev.map((e) =>
        (e._id || e.id) === eventId
          ? { ...e, isPublic: newIsPublic }
          : e
      )
    );

    try {
      setTogglingId(eventId);

      const response = await axios.patch(
        `${backendUrl}/api/events/${eventId}/visibility`,
        {},
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success(response.data.message);
      } else {
        throw new Error("Failed");
      }
    } catch (error) {
      // Rollback on failure
      setLocalEvents((prev) =>
        prev.map((e) =>
          (e._id || e.id) === eventId
            ? { ...e, isPublic: event.isPublic }
            : e
        )
      );

      toast.error(
        error.response?.data?.message || "Failed to toggle visibility"
      );
    } finally {
      setTogglingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 mb-10">
      {/* Header */}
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
                <th className="px-4 py-3 font-semibold">Event No</th>
                <th className="px-4 py-3 font-semibold">Event Name</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Share Code</th>
                <th className="px-4 py-3 font-semibold">Total Photos</th>
                <th className="px-4 py-3 font-semibold text-right">
                  Storage (GB)
                </th>
                {/* ✅ New Column */}
                <th className="px-4 py-3 font-semibold text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {localEvents.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-6 text-center text-gray-500 dark:text-gray-400"
                  >
                    No events found.
                  </td>
                </tr>
              )}

              {localEvents.map((event, index) => {
                const eventId = event._id || event.id;

                return (
                  <tr
                    key={eventId}
                    className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50/80 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <td className="px-4 py-3 text-black dark:text-white">
                      {index+1}
                    </td>

                    <td className="px-4 py-3 text-black dark:text-white">
                      {event.eventName || "Untitled Event"}
                    </td>

                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                      {event.eventDate
                        ? new Date(event.eventDate).toLocaleDateString()
                        : "-"}
                    </td>

                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                      {event.shareCode}
                    </td>

                    <td className="px-4 py-3 text-black dark:text-white font-semibold">
                      {event.photosCount || 0}
                    </td>

                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-semibold">
                      {(event.totalEventSize || 0).toFixed(2)} GB
                    </td>

                    {/* ✅ Action Column */}
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleToggleVisibility(event)}
                        disabled={togglingId === eventId}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold text-white disabled:opacity-50 ${
                          event.isPublic
                            ? "bg-orange-500 hover:bg-orange-600"
                            : "bg-green-500 hover:bg-green-600"
                        }`}
                      >
                        {togglingId === eventId
                          ? "..."
                          : event.isPublic
                          ? "Make Private"
                          : "Make Public"}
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
