// pages/dashboard/events/EventsSection.jsx
import React from "react";
import { motion } from "motion/react";
import EventCard from "./EventCard";

const EventsSection = ({ events, loading, setShowCreateEvent, onEventDelete }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Your Events</h2>

        <button
          onClick={() => setShowCreateEvent(true)}
          className="text-black dark:text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:scale-115 duration-500 border-2 border-black dark:border-white"
        >
          + Create Event
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg text-gray-500 mb-4">No events yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} onDelete={onEventDelete} />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default EventsSection;
