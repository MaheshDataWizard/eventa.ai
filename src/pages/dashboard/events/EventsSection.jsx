import React, { useState } from "react";
import { motion } from "motion/react";
import EventCard from "./EventCard";

const EventsSection = ({ events, loading, setShowCreateEvent, onEventDelete }) => {
  const [filterName, setFilterName] = useState("");
  const [filterDate, setFilterDate] = useState("");
  
  // Filter events
  const filteredEvents = events.filter((event) => {
    const matchesName = event.eventName?.toLowerCase().includes(filterName.toLowerCase());
    const matchesDate = !filterDate || 
      new Date(event.eventDate).toDateString() === new Date(filterDate).toDateString();
    return matchesName && matchesDate;
  });

  const clearFilters = () => {
    setFilterName("");
    setFilterDate("");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto"
    >
      {/* Header + Create Button */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold text-black dark:text-white">Your Events</h2>
        <button
          onClick={() => setShowCreateEvent(true)}
          className="text-black dark:text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 duration-300 border-2 border-black dark:border-white w-full lg:w-auto"
        >
          + Create Event
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-4 mb-8 border border-gray-200/50 dark:border-gray-700/50 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search by Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Search Events
            </label>
            <input
              type="text"
              placeholder="Event name..."
              value={filterName}
              onChange={(e) => setFilterName(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:border-indigo-500 focus:ring-2 ring-indigo-500/20 focus:outline-none bg-white/50 dark:bg-gray-900/50 transition-all text-sm"
            />
          </div>

          {/* Filter by Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Filter Date
            </label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:border-indigo-500 focus:ring-2 ring-indigo-500/20 focus:outline-none bg-white/50 dark:bg-gray-900/50 transition-all text-sm"
            />
          </div>

          {/* Results Count + Clear */}
          <div className="flex flex-col justify-center md:col-span-2 lg:col-span-1">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {filteredEvents.length} of {events.length} events
            </div>
            {(filterName || filterDate) && (
              <button
                onClick={clearFilters}
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-medium text-sm underline hover:no-underline transition-all"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-4xl mb-4">📭</div>
          <p className="text-xl font-semibold text-gray-500 mb-2">No events match your filters</p>
          <p className="text-gray-400 mb-6">Try adjusting your search or date filter</p>
          {events.length > 0 && (
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-indigo-500 text-white rounded-xl font-semibold hover:bg-indigo-600 transition-all"
            >
              Show All Events
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event._id || event.id} event={event} onDelete={onEventDelete} />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default EventsSection;
