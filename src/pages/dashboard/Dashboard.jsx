import React, { useState, lazy, Suspense } from "react";
import axios from "axios";
import { useAppContext } from "../../context/AppContext";

import DashboardHeader from "./components/DashboardHeader";
import DashboardTabs from "./components/DashboardTabs";
import FullPageLoader from "../../components/FullPageLoader";

/* Lazy sections */
const EventsSection = lazy(() => import("./events/EventsSection"));
const PaymentsSection = lazy(() => import("./payments/PaymentsSection"));
const PaymentSettings = lazy(() => import("./payments/PaymentSettings"));
const EventSettings = lazy(() => import("./events/EventSettings"));


const Dashboard = () => {
  const { user, loading: authLoading, setUser, navigate, backendUrl, events, setEvents, handleEventDelete } = useAppContext();

  const [activeTab, setActiveTab] = useState("events");
  const [eventsLoading, setEventsLoading] = useState(false);
  const [showCreateEvent, setShowCreateEvent] = useState(false);

  // 🔐 Auth still loading → block render
  if (authLoading) {
    return <FullPageLoader />;
  }

  // Safety guard (should rarely hit because of ProtectedRoute)
  if (!user) {
    return null;
  }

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
      setUser(null);
      navigate("/", { replace: true });
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black px-6 py-6">
      <DashboardHeader user={user} logout={logout} events={events} />

      <DashboardTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <Suspense fallback={<FullPageLoader />}>
        {activeTab === "events" && (
          <EventsSection
            events={events}
            loading={eventsLoading}
            setShowCreateEvent={setShowCreateEvent}
            onEventDelete={handleEventDelete}
          />
        )}

        {activeTab === "payments" && <PaymentsSection />}

        {activeTab === "settings" && <PaymentSettings />}

        {activeTab === "event-settings" && (
          <EventSettings events={events} />
        )}
      </Suspense>
    </div>
  );
};

export default Dashboard;