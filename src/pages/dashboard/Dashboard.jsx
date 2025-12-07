// pages/dashboard/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import axios from "axios";
import CreateEventModal from "./CreateEventModal";
import EventCard from "./EventCard";
import PaymentSettings from "./PaymentSettings";

const Dashboard = () => {
  const { user, setUser, navigate } = useAppContext();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [activeTab, setActiveTab] = useState("events"); // events | payments | settings

  // ✅ Fetch photographer events
  useEffect(() => {
    if (!user) return;

    const fetchEvents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/events", {
          withCredentials: true
        });
        if (response.data.success) {
          setEvents(response.data.events);
        }
      } catch (error) {
        console.error("Failed to fetch events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [user]);

  const logout = async () => {
    try {
      await axios.post("http://localhost:5000/api/user/logout", {}, {
        withCredentials: true
      });
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your events and earnings
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={logout}
              className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Total Events</h3>
            <p className="text-3xl font-bold text-indigo-600 mt-2">{events.length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Public Galleries</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {events.filter(e => e.isPublic).length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Earnings</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">₹0</p>
            <p className="text-sm text-gray-500 mt-1">Configure payments</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto">
        <div className="flex bg-white dark:bg-gray-800 rounded-xl p-1 shadow-lg mb-8">
          <button
            onClick={() => setActiveTab("events")}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
              activeTab === "events"
                ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
                : "text-gray-700 dark:text-gray-300 hover:text-indigo-600"
            }`}
          >
            Events ({events.length})
          </button>
          <button
            onClick={() => setActiveTab("payments")}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
              activeTab === "payments"
                ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
                : "text-gray-700 dark:text-gray-300 hover:text-indigo-600"
            }`}
          >
            Payments
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
              activeTab === "settings"
                ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
                : "text-gray-700 dark:text-gray-300 hover:text-indigo-600"
            }`}
          >
            Settings
          </button>
        </div>

        {/* Events Tab */}
        {activeTab === "events" && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Events</h2>
              <button
                onClick={() => setShowCreateEvent(true)}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                + Create Event
              </button>
            </div>
            
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
              </div>
            ) : events.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500 dark:text-gray-400 mb-4">No events yet</p>
                <button
                  onClick={() => setShowCreateEvent(true)}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-xl font-medium"
                >
                  Create your first event
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === "payments" && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Payment History</h2>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center">
              <p className="text-gray-500 dark:text-gray-400 text-lg">Payment history coming soon...</p>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && <PaymentSettings />}

        {/* Create Event Modal */}
        {showCreateEvent && (
          <CreateEventModal onClose={() => setShowCreateEvent(false)} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
