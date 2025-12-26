import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import QRModal from "../../../components/QRModal";
import UploadPhotos from "../UploadPhotos";
import { useAppContext } from "../../../context/AppContext";

const EventCard = ({ event, onDelete }) => {
  const navigate = useNavigate();
  const { backendUrl } = useAppContext();

  // Local state for smooth optimistic updates
  const [localEvent, setLocalEvent] = useState(event);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  // Sync with props when event changes
  useEffect(() => {
    setLocalEvent(event);
  }, [event]);

  const shareUrl = `${window.location.origin}/event/${localEvent?.shareCode ?? ""}`;

  // ✅ PERFECT: Toggle visibility (owner always sees event, others don't)
  const handleToggleVisibility = async () => {
    try {
      // Instant optimistic update
      const newIsPublic = !localEvent.isPublic;
      setLocalEvent({ ...localEvent, isPublic: newIsPublic });

      setIsToggling(true);
      const eventId = localEvent._id || localEvent.id;

      const response = await axios.patch(
        `${backendUrl}/api/events/${eventId}/visibility`,
        {},
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success(response.data.message);
      } else {
        // Rollback on backend failure
        setLocalEvent(event);
        toast.error("Failed to update. Reverted.");
      }
    } catch (error) {
      // Rollback on error
      setLocalEvent(event);
      toast.error(error.response?.data?.message || "Failed to toggle visibility");
    } finally {
      setIsToggling(false);
    }
  };

  const handleDelete = async () => {
    if (!showDeleteConfirm) {
      setShowDeleteConfirm(true);
      return;
    }

    try {
      setIsDeleting(true);
      const eventId = localEvent._id || localEvent.id;
      const response = await axios.delete(
        `${backendUrl}/api/events/${eventId}`,
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success("Event deleted successfully");
        if (onDelete) {
          onDelete(eventId);
        }
      } else {
        toast.error(response.data.message || "Failed to delete event");
      }
    } catch (error) {
      console.error("Delete event error:", error);
      toast.error(
        error.response?.data?.message || "Failed to delete event. Please try again."
      );
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  if (showUpload) {
    return (
      <UploadPhotos
        eventId={localEvent._id || localEvent.id}
        eventName={localEvent.eventName}
        onClose={() => setShowUpload(false)}
      />
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white dark:bg-gray-800 my-6 mx-6 rounded-2xl shadow-lg overflow-hidden border border-gray-300 dark:border-gray-600 p-5 hover:scale-105 duration-300"
      >
        {/* Event Title */}
        <div className="flex items-center justify-center mb-4">
          <p className="text-2xl font-bold text-black dark:text-white">
            {localEvent?.eventName}
          </p>
        </div>

        {/* Event Info */}
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            <span className="font-semibold">Date:</span>{" "}
            {localEvent?.eventDate
              ? new Date(localEvent.eventDate).toLocaleDateString()
              : "-"}
          </p>

          <p>
            <span className="font-semibold">Location:</span>{" "}
            {localEvent?.location ?? "-"}
          </p>

          <p>
            <span className="font-semibold">Invite Code:</span>{" "}
            {localEvent?.shareCode ?? "-"}
          </p>

          <p>
            <span className="font-semibold">Photos:</span>{" "}
            {localEvent?.photosCount ?? 0}
          </p>

          {/* ✅ Status Badge */}
          <p>
            <span className="font-semibold">Status:</span>{" "}
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                localEvent?.isPublic
                  ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200"
                  : "bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200"
              }`}
            >
              {localEvent?.isPublic ? "Public" : "Private"}
            </span>
            <span className="text-xs ml-1 text-gray-500 dark:text-gray-400">
              ({localEvent?.isPublic ? "Anyone can view" : "Owner only"})
            </span>
          </p>
        </div>

        {/* Buttons */}
        {showDeleteConfirm ? (
          <div className="mt-6 space-y-3">
            <p className="text-center text-red-600 dark:text-red-400 font-semibold text-sm">
              Are you sure? This will delete all photos and cannot be undone.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isDeleting}
                className="py-3 px-2 rounded-xl font-semibold border border-gray-800 dark:border-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="py-3 px-2 bg-red-500 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-sm"
              >
                {isDeleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 mt-6">
            {/* ✅ PERFECT Smart View Button */}
            <button
              onClick={() => {
                const route = localEvent?.isPublic
                  ? `/event/${localEvent.shareCode}`      // ✅ Public
                  : `/private/${localEvent.shareCode}`;   // ✅ Private
                navigate(route);
              }}
              className="py-3 px-2 rounded-xl font-semibold border border-gray-800 dark:text-white dark:border-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-sm"
            >
              View
            </button>

            {/* Upload */}
            <button
              onClick={() => setShowUpload(true)}
              className="py-3 px-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-sm"
            >
              Upload
            </button>

            {/* Share QR */}
            <button
              onClick={() => setShowQRModal(true)}
              className="py-3 px-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl font-semibold shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-sm"
            >
              Share QR
            </button>

            {/* ✅ Toggle Visibility */}
            <button
              onClick={handleToggleVisibility}
              disabled={isToggling}
              className={`py-3 px-2 rounded-xl font-semibold shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-sm text-xs disabled:opacity-50 disabled:cursor-not-allowed ${
                localEvent?.isPublic
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : "bg-green-500 hover:bg-green-600 text-white"
              }`}
              title={`Make event ${localEvent?.isPublic ? "private (owner only)" : "public (anyone)"}`}
            >
              {isToggling
                ? "..."
                : localEvent?.isPublic
                ? "Make Private"
                : "Make Public"}
            </button>

            {/* Delete */}
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="py-3 px-2 bg-red-500 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-sm"
            >
              Delete
            </button>
          </div>
        )}
      </motion.div>

      {/* QR Modal */}
      {showQRModal && (
        <QRModal
          isOpen={showQRModal}
          onClose={() => setShowQRModal(false)}
          shareUrl={shareUrl}
          eventName={localEvent?.eventName ?? ""}
        />
      )}
    </>
  );
};

export default EventCard;