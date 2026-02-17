import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../../context/AppContext";
import FullPageLoader from "../../../components/FullPageLoader";
import EventsSection from "./EventsSection";
import CreateEventModal from "./CreateEventModal";
import Footer from "../../../components/Footer";

const AllEventsPage = () => {
    const { user, loading: authLoading, events, handleEventDelete, eventsLoading } = useAppContext();
    const [showCreateEvent, setShowCreateEvent] = useState(false);

    // 🔐 Auth still loading → block render
    if (authLoading) {
        return <FullPageLoader />;
    }

    // Safety guard
    if (!user) {
        return null;
    }

    const photographerInfo = {
        name: user?.name || "Eventa.ai Photography",
        email: user?.email || "contact@eventa.ai",
        phone: user?.phone || "+91 9876543210",
        socialMedia: {
            facebook: "https://facebook.com",
            instagram: "https://instagram.com",
            linkedin: "https://linkedin.com",
            twitter: "https://twitter.com",
        },
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black px-6 py-6 flex flex-col">
            <div className="flex-1">
                {/* Breadcrumb or Back Button */}
                <div className="max-w-6xl mx-auto mb-6">
                    <Link
                        to="/dashboard"
                        className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-2"
                    >
                        ← Back to Dashboard
                    </Link>
                </div>

                <EventsSection
                    events={events}
                    loading={eventsLoading}
                    setShowCreateEvent={setShowCreateEvent}
                    onEventDelete={handleEventDelete}
                // No limit prop here, so it shows all
                />
            </div>

            {/* ✅ actually render the modal */}
            {showCreateEvent && (
                <CreateEventModal onClose={() => setShowCreateEvent(false)} />
            )}

            {/* Footer */}
            <Footer
                theme="dark"
                photographerInfo={photographerInfo}
                className="!pt-8 !pb-6 !px-0 sm:!px-0"
            />
        </div>
    );
};

export default AllEventsPage;
