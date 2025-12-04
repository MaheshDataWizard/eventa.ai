// pages/dashboard/events/EventCard.jsx
import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  console.log({...event})
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100"
    >
      {/* Event banner */}
      <div className="h-40 bg-linear-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white">
        <p className="text-2xl font-semibold">{event.eventName}</p>
      </div>

      <div className="p-6 space-y-2">
        <p className="text-gray-600 dark:text-gray-300">
          <span className="font-semibold">Date:</span> {new Date(event.eventDate).toLocaleDateString()}
        </p>

        <p className="text-gray-600 dark:text-gray-300">
          <span className="font-semibold">Location:</span> {event.location}
        </p>

        <p className="text-gray-600 dark:text-gray-300">
          <span className="font-semibold">Invite Code:</span> {event.shareCode}
        </p>
      </div>

      {/* Buttons */}
      <div className="p-6 pt-0 flex gap-4">
        <button
          onClick={() => navigate(`/event/${event.shareCode}`)}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl font-medium"
        >
          View
        </button>

        <button
          onClick={() => navigator.clipboard.writeText(`${window.location.origin}/event/${event.shareCode}`)}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-medium"
        >
          Share
        </button>
      </div>
    </motion.div>
  );
};

export default EventCard;
