import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import QRModal from "../../../components/QRModal";

const EventCard = ({ event }) => {
  const navigate = useNavigate();
  const [showQRModal, setShowQRModal] = useState(false);

  // defensive: ensure shareCode exists
  const shareUrl = `${window.location.origin}/event/${event?.shareCode ?? ""}`;

  return (
    <>
      {" "}
      {!showQRModal ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white dark:bg-gray-800 my-6 mx-6 rounded-2xl shadow-lg overflow-hidden border border-gray-300 dark:border-gray-600 p-5 hover:scale-105 duration-300"
        >
          {/* Event Title */}
          <div className="flex items-center justify-center mb-4">
            <p className="text-2xl font-bold text-black dark:text-white">
              {event?.eventName}
            </p>
          </div>

          {/* Event Info */}
          <div className="space-y-2 text-gray-700 dark:text-gray-300">
            <p>
              <span className="font-semibold">Date:</span>{" "}
              {event?.eventDate
                ? new Date(event.eventDate).toLocaleDateString()
                : "-"}
            </p>

            <p>
              <span className="font-semibold">Location:</span>{" "}
              {event?.location ?? "-"}
            </p>

            <p>
              <span className="font-semibold">Invite Code:</span>{" "}
              {event?.shareCode ?? "-"}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => navigate(`/event/${event?.shareCode ?? ""}`)}
              className="flex-1 text-black dark:text-white py-3 px-6 rounded-xl font-semibold border border-gray-800 dark:border-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              View
            </button>

            <button
              onClick={() => setShowQRModal(true)}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-xl font-semibold shadow-md hover:shadow-xl transform hover:-translate-y-1 hover:from-green-600 hover:to-green-700 transition-all duration-200"
            >
              Share QR
            </button>
          </div>

          {/* QR Modal */}
        </motion.div>
      ) : (
        <QRModal
          isOpen={showQRModal}
          onClose={() => setShowQRModal(false)}
          shareUrl={shareUrl}
          eventName={event?.eventName ?? ""}
        />
      )}
    </>
  );
};

export default EventCard;
