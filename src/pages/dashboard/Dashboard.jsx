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

const Dashboard = () => {
  const { user, setUser, navigate } = useAppContext();
  const [events, setEvents] = useState([]);
  const [activeTab, setActiveTab] = useState("events");
  const [loading, setLoading] = useState(true);
  const [showCreateEvent, setShowCreateEvent] = useState(false);

  useEffect(() => {
    if (!user) return;

    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/events", {
          withCredentials: true
        });

        console.log("Response : ",res.data)
        if (res.data.success) {
          setEvents(res.data.events);
        }
      } catch (err) {
        console.error("Events fetch failed");
      }
      setLoading(false);
    };

    fetchEvents();
  }, [user]);

  const logout = async () => {
    await axios.post("http://localhost:5000/api/user/logout", {}, { withCredentials: true });
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-6">
      
      <DashboardHeader 
        user={user} 
        logout={logout} 
        events={events} 
      />

      <DashboardTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "events" && (
        <EventsSection 
          events={events} 
          loading={loading} 
          setShowCreateEvent={setShowCreateEvent} 
        />
      )}

      {activeTab === "payments" && <PaymentsSection />}

      {activeTab === "settings" && <PaymentSettings />}

      {showCreateEvent && (
        <CreateEventModal onClose={() => setShowCreateEvent(false)} />
      )}

    </div>
  );
};

export default Dashboard;
