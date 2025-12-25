import { useState } from "react";
import { motion } from "motion/react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../../context/AppContext";

const CreateEventModal = ({ onClose }) => {
  const navigate = useNavigate();
  const { backendUrl } = useAppContext();

  const [formData, setFormData] = useState({
    eventName: "",
    eventDate: "",
    location: "",
    upiId: "",
    isPublic: false,
  });

  const [loading, setLoading] = useState(false);

  // Unified input styles
  const inputClasses = `
    w-full px-3 py-2 sm:px-4 sm:py-2 
    rounded-xl border border-gray-300 dark:border-gray-700 
    dark:bg-gray-800 dark:text-white shadow-sm 
    text-sm sm:text-base
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
    transition-all duration-200
  `;

  const handleDateChange = (date) => {
    setFormData({ ...formData, eventDate: date });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        `${backendUrl}/api/events`,
        {
          ...formData,
          eventDate: formData.eventDate
            ? new Date(formData.eventDate).toISOString()
            : null,
        },
        { withCredentials: true }
      );

      toast.success("Event created successfully!");
      navigate("/dashboard");
      window.location.reload();
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to create event";
      toast.error(errorMessage);
      console.error("Create event error:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDisplayDate = (value) => {
    if (!value) return "";
    const date = new Date(value);
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="
          w-full 
          max-w-sm sm:max-w-md md:max-w-lg 
          bg-white dark:bg-gray-900 
          rounded-2xl 
          shadow-2xl 
          border-2 border-gray-700 
          px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6
        "
      >
        <h2 className="text-base sm:text-lg md:text-xl font-bold mb-4 text-center dark:text-white">
          Create New Event
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm sm:text-base">
          {/* Event Name */}
          <div>
            <label className="block text-gray-600 dark:text-gray-300 mb-1 font-medium">
              Event Name *
            </label>
            <input
              type="text"
              name="eventName"
              value={formData.eventName}
              placeholder="Enter event name"
              onChange={handleChange}
              required
              className={inputClasses}
            />
          </div>

          {/* Date Picker */}
          <div>
            <label className="block text-gray-600 dark:text-gray-300 mb-1 font-medium">
              Event Date *
            </label>
            <div className="relative">
              <input
                type="date"
                value={formData.eventDate}
                onChange={(e) => handleDateChange(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
                className={inputClasses.replace("dark:bg-gray-800", "dark:bg-white/5")}
              />
              {formData.eventDate && (
                <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  {formatDisplayDate(formData.eventDate)}
                </p>
              )}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-600 dark:text-gray-300 mb-1 font-medium">
              Location *
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              placeholder="Enter event location"
              onChange={handleChange}
              required
              className={inputClasses}
            />
          </div>

          {/* UPI ID */}
          <div>
            <label className="block text-gray-600 dark:text-gray-300 mb-1 font-medium">
              UPI ID *
            </label>
            <input
              type="text"
              name="upiId"
              value={formData.upiId}
              placeholder="Enter your UPI ID (e.g., user@upi)"
              onChange={handleChange}
              required
              className={inputClasses}
            />
          </div>

          {/* Public Checkbox */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isPublic"
              checked={formData.isPublic}
              onChange={handleChange}
              className="w-5 h-5 rounded-md border-gray-300 dark:border-gray-600 focus:ring-blue-500"
            />
            <label className="text-gray-700 dark:text-gray-300 cursor-pointer select-none">
              Make event public
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="
                flex-1 py-2.5 sm:py-3 px-4 rounded-xl font-semibold shadow-lg 
                bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 
                text-white transition-all duration-200 text-sm sm:text-base
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {loading ? "Creating..." : "Create Event"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="
                flex-1 py-2.5 sm:py-3 px-4 rounded-xl font-semibold shadow-lg 
                bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 
                text-gray-800 dark:text-gray-200 transition-all duration-200 text-sm sm:text-base
              "
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default CreateEventModal;
