import { useState } from "react";
import { motion } from "motion/react";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../../context/AppContext";

const CreateEventModal = ({ onClose }) => {
  const navigate = useNavigate();
  const { backendUrl } = useAppContext();

  const [formData, setFormData] = useState({
    eventName: "",
    eventDate: null,
    location: "",
    isPublic: false,
  });

  const [loading, setLoading] = useState(false);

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
          eventDate: formData.eventDate?.toISOString(),
        },
        { withCredentials: true }
      );

      navigate("/dashboard");
      window.location.reload();
    } catch (err) {
      console.log("Event create error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="bg-white dark:bg-gray-900 p-8 rounded-2xl max-w-lg w-full shadow-2xl"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Create New Event
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Event Name */}
          <div>
            <label className="block text-gray-600 dark:text-gray-300 font-medium mb-1">
              Event Name *
            </label>
            <input
              type="text"
              name="eventName"
              value={formData.eventName}
              placeholder="Enter event name"
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl border shadow-sm dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Date Picker */}
          <div>
            <label className="block text-gray-600 dark:text-gray-300 font-medium mb-1">
              Event Date *
            </label>

            <DatePicker
              selected={formData.eventDate}
              onChange={handleDateChange}
              dateFormat="dd MMM yyyy"
              placeholderText="Select event date"

              className="
                w-full px-4 py-2 rounded-xl border shadow-sm
                dark:bg-gray-800 dark:text-white
                focus:outline-none
              "

              calendarClassName="
                !bg-white dark:!bg-gray-900 
                !rounded-xl !p-4
                !border dark:!border-gray-700
              "

              dayClassName={() =>
                "rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              }

              popperClassName="z-50"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-600 dark:text-gray-300 font-medium mb-1">
              Location *
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              placeholder="Enter event location"
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl border shadow-sm dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* Public Checkbox */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isPublic"
              checked={formData.isPublic}
              onChange={handleChange}
              className="w-5 h-5 rounded-md"
            />
            <label className="text-gray-700 dark:text-gray-300">
              Make event public
            </label>
          </div>

          {/* Submit */}
          <button
            disabled={loading}
            className="w-full text-black dark:text-white py-3 rounded-xl font-semibold shadow-lg bg-gray-100 dark:bg-gray-800"
          >
            {loading ? "Creating..." : "Create Event"}
          </button>
        </form>

        <button
          onClick={onClose}
          className="mt-4 w-full text-center text-red-500 hover:underline font-medium"
        >
          Cancel
        </button>
      </motion.div>
    </div>
  );
};

export default CreateEventModal;
