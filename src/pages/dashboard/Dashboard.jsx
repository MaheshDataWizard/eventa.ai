// pages/dashboard/Dashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAppContext } from "../../context/AppContext";

import DashboardHeader from "./components/DashboardHeader";
import DashboardTabs from "./components/DashboardTabs";
import EventsSection from "./events/EventsSection";
import PaymentsSection from "./payments/PaymentsSection";
import PaymentSettings from "./settings/PaymentSettings";
import CreateEventModal from "./events/CreateEventModal";
import DashboardStorage from "./components/DashboardStorage";
const Dashboard = () => {
  const { user, setUser, navigate, backendUrl } = useAppContext();
  const [events, setEvents] = useState([]);
  const [activeTab, setActiveTab] = useState("events");
  const [loading, setLoading] = useState(true);
  const [showCreateEvent, setShowCreateEvent] = useState(false);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${backendUrl}/api/events`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setEvents(res.data.events);
      }
    } catch (err) {
      console.error("Events fetch failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    fetchEvents();
  }, [user]);

  const handleEventDelete = (deletedEventId) => {
    // Remove the deleted event from the list
    setEvents((prevEvents) =>
      prevEvents.filter((event) => (event._id || event.id) !== deletedEventId)
    );
  };

  const logout = async () => {
    try {
      await axios.post(
        `${backendUrl}/api/user/logout`,
        {},
        { withCredentials: true }
      );
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("user");
      setUser(null);
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black px-6 py-6">
      <DashboardHeader user={user} logout={logout} events={events} />

      <DashboardTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "events" && (
        <EventsSection
          events={events}
          loading={loading}
          setShowCreateEvent={setShowCreateEvent}
          onEventDelete={handleEventDelete}
        />
      )}

      {activeTab === "payments" && <PaymentsSection />}

      {activeTab === "settings" && <PaymentSettings />}

      {activeTab === "storage" && <DashboardStorage events={events} />}

      {showCreateEvent && (
        <CreateEventModal onClose={() => setShowCreateEvent(false)} />
      )}
    </div>
  );
};

export default Dashboard;
