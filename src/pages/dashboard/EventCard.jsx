import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useAppContext } from "../../context/AppContext";

const EventCard = ({ event }) => {
  const { navigate } = useAppContext();

  const togglePublic = async () => {
    try {
      await axios.put(`http://localhost:5000/api/events/${event._id}/toggle-public`, {}, {
        withCredentials: true
      });
      // Refresh events (handled by parent)
      window.location.reload();
    } catch (error) {
      console.error("Failed to toggle public");
    }
  };

  const deleteEvent = async () => {
    if (confirm("Delete this event?")) {
      try {
        await axios.delete(`http://localhost:5000/api/events/${event._id}`, {
          withCredentials: true
        });
        window.location.reload();
      } catch (error) {
        console.error("Failed to delete event");
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <div className="text-white text-center">
          <h3 className="text-2xl font-bold">{event.name}</h3>
          <p className="text-sm opacity-90 mt-1">Share Code: {event.shareCode}</p>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm text-gray-500">Created</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {new Date(event.createdAt).toLocaleDateString()}
            </p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            event.isPublic 
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" 
              : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
          }`}>
            {event.isPublic ? "Public" : "Private"}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mb-6">
          <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-2xl font-bold text-indigo-600">{event.photoCount || 0}</p>
            <p className="text-xs text-gray-500">Photos</p>
          </div>
          <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="text-2xl font-bold text-purple-600">₹0</p>
            <p className="text-xs text-gray-500">Earnings</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <Link
            to={`/event/${event.shareCode}`}
            target="_blank"
            className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-center py-2 px-4 rounded-xl font-medium transition-all"
          >
            View Gallery →
          </Link>
          <button
            onClick={togglePublic}
            className={`flex-1 py-2 px-4 rounded-xl font-medium transition-all text-sm ${
              event.isPublic
                ? "bg-orange-500 hover:bg-orange-600 text-white"
                : "bg-green-500 hover:bg-green-600 text-white"
            }`}
          >
            {event.isPublic ? "Make Private" : "Make Public"}
          </button>
          <button
            onClick={deleteEvent}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-xl font-medium transition-all text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
