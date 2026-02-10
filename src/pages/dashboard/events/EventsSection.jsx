import React, { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import EventCard from "./EventCard";

const EventsSection = ({
  events,
  loading,
  setShowCreateEvent,
  onEventDelete,
  limit,
}) => {
  const [filterName, setFilterName] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [quickFilter, setQuickFilter] = useState("all"); // ✅ Quick filter state

  // 🔍 Filter events logic
  const filteredEvents = events.filter((event) => {
    // Name filter
    const matchesName = event.eventName
      ?.toLowerCase()
      .includes(filterName.toLowerCase());

    // Date picker filter
    const matchesDate =
      !filterDate ||
      new Date(event.eventDate).toDateString() ===
      new Date(filterDate).toDateString();

    // Quick filter logic
    let matchesQuickFilter = true;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const eventDate = new Date(event.eventDate);
    eventDate.setHours(0, 0, 0, 0);

    switch (quickFilter) {
      case "public":
        matchesQuickFilter = event.isPublic === true;
        break;

      case "private":
        matchesQuickFilter = event.isPublic === false;
        break;

      case "upcoming":
        matchesQuickFilter = eventDate >= today;
        break;

      case "past":
        matchesQuickFilter = eventDate < today;
        break;

      default:
        matchesQuickFilter = true;
    }

    return matchesName && matchesDate && matchesQuickFilter;
  });

  // 🧹 Clear all filters
  const clearFilters = () => {
    setFilterName("");
    setFilterDate("");
    setQuickFilter("all");
  };

  // ✂️ Limit events if prop is provided
  const displayedEvents = limit ? filteredEvents.slice(0, limit) : filteredEvents;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold text-black dark:text-white">
          Your Events
        </h2>
        <button
          onClick={() => setShowCreateEvent(true)}
          className="text-black dark:text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 duration-300 border-2 border-black dark:border-white w-full lg:w-auto"
        >
          + Create Event
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl p-6 mb-10 border border-white/50 dark:border-gray-700/50 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">

          {/* Search */}
          <div>
            <label className="block text-xs font-semibold uppercase text-gray-700 dark:text-white mb-2">
              Search Events
            </label>
            <input
              type="text"
              placeholder="Type event name..."
              value={filterName}
              onChange={(e) => setFilterName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-gray-800 text-black dark:text-white border"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-semibold uppercase text-gray-700 dark:text-white mb-2">
              Event Date
            </label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-gray-800 text-black dark:text-white border"
            />
          </div>

          {/* Quick Filter */}
          <div className="">
            <label className="block text-xs font-semibold uppercase text-gray-700 dark:text-white mb-2">
              Quick Filter
            </label>
            <select
              value={quickFilter}
              onChange={(e) => setQuickFilter(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-gray-800 text-black dark:text-white border cursor-pointer"
            >
              <option value="all">All Events</option>
              <option value="public">Public Only</option>
              <option value="private">Private Only</option>
              <option value="upcoming">Upcoming</option>
              <option value="past">Past Events</option>
            </select>
          </div>

          {/* Results */}
          <div className="flex flex-col justify-center gap-3">
            <div className="text-sm font-semibold text-gray-800 dark:text-white">
              {filteredEvents.length} of {events.length} events
            </div>

            {(filterName || filterDate || quickFilter !== "all") && (
              <button
                onClick={clearFilters}
                className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Events */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full" />
        </div>
      ) : events.length === 0 ? (
        // No events at all
        <div className="text-center py-20 text-gray-500">
          You don’t have any events yet.
        </div>
      ) : filteredEvents.length === 0 ? (
        // Events exist but filters hide them
        <div className="text-center py-20 text-gray-500">
          No events match your selected filters.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedEvents.map((event) => (
              <EventCard
                key={event._id || event.id}
                event={event}
                onDelete={onEventDelete}
              />
            ))}
          </div>

          {/* View All Button */}
          {limit && filteredEvents.length > limit && (
            <div className="flex justify-center mt-10">
              <Link
                to="/dashboard/all-events"
                className="px-8 py-3 mb-4 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-xl hover:scale-105 transition-transform shadow-lg"
              >
                View All Events
              </Link>
            </div>
          )}
        </>
      )}

    </motion.div>
  );
};

export default EventsSection;
